import json,subprocess,sys,re
sys.path.insert(0,'/root/v4');sys.path.insert(0,"/root/v14")
import script
from mix import mix
def dur(p):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True).stdout)
AMB={'hook':('wind',-30),'flood':('birds',-28),'tax':('birds',-30),'pyramid':('wind',-30),'village':('wind',-32),'kadesh':('wind',-26),'temple':('hum',-30),'embalm':('hum',-30),'afterlife':('hum',-30),'intro':('wind',-32)}
SF='/root/v5/sfx/';S4='/root/v4/sfxn/'
def amb(n):return (SF if n in('ocean','hum','bell','gull','static','hatch') else S4)+n+'.wav'
segs=[];voice=[];fx=[];T=0;prev_card=False;caps=[]
for i,s in enumerate(script.SEG):
    if s[0]=='card':
        d=2.8;segs.append({'type':'card','title':s[1],'pay':s[2],'rank':s[3],'d':d})
        fx+= [{'f':S4+'whoosh.wav','t':T,'g':-6},{'f':SF+'bell.wav','t':T+0.5,'g':-8}]
        T+=d;prev_card=True;continue
    key=s[1];t=0.35 if not prev_card else 0.5;lines=[]
    for j,(who,txt) in enumerate(s[2]):
        a=f'/root/v14/vo/{i:02d}_{j}.mp3';w=json.load(open(a[:-4]+'.json'));d=dur(a)
        ww=[[x[1],x[2]] for x in w if not x[0].startswith('[')];words=[x[0] for x in w if not x[0].startswith('[')]
        lines.append({'who':who,'t0':round(t,3),'t1':round(t+d,3),'w':ww})
        voice.append({'f':a,'t':T+t,'g':0,'distant':False})
        cw,cs=[],[]
        for x,y in zip(words,ww):
            if cw and cw[-1].isdigit() and x.strip('.,!?').isdigit() and (cw[-1]+x.strip('.,!?')) in txt:cw[-1]+=x;cs[-1]=[cs[-1][0],y[1]]
            else:cw.append(x);cs.append(list(y))
        caps.append((who,T+t,cs,cw))
        t+=d+(0.3 if who!=s[2][min(j+1,len(s[2])-1)][0] else 0.22)
    D=round(t+0.35,3);segs.append({'type':'scene','key':key,'d':D,'intro':prev_card,'lines':lines})
    a=AMB.get(key)
    if a:fx.append({'f':amb(a[0]),'t':T,'g':a[1],'loop':D})
    L_=lines
    if key=='hook':fx+=[{'f':S4+'cheer.wav','t':T+L_[0]['t0']+3,'g':-24},{'f':S4+'punch.wav','t':T+L_[1]['t0']+0.2,'g':-16},{'f':S4+'reveal.wav','t':T+L_[2]['t0']+0.4,'g':-12}]
    if key=='intro':fx+=[{'f':S4+'whoosh.wav','t':T+0.3,'g':-14}]
    if key=='flood':fx+=[{'f':SF+'ocean.wav','t':T+L_[1]['t0'],'g':-24},{'f':S4+'whoosh.wav','t':T+L_[3]['t0'],'g':-14}]
    if key=='tax':fx+=[{'f':S4+'paper.wav','t':T+L_[0]['t0']+2,'g':-16},{'f':S4+'cash.wav','t':T+L_[1]['t1'],'g':-16},{'f':S4+'punch.wav','t':T+L_[3]['t0']+2,'g':-20}]
    if key=='pyramid':fx+=[{'f':S4+'reveal.wav','t':T+L_[1]['t0'],'g':-12},{'f':S4+'boom.wav','t':T+L_[1]['t0']+3,'g':-20},{'f':S4+'spray.wav','t':T+L_[4]['t0']+2,'g':-18}]
    if key=='village':fx+=[{'f':S4+'cheer.wav','t':T+L_[2]['t0'],'g':-22},{'f':S4+'reveal.wav','t':T+L_[3]['t1']-1.5,'g':-14}]
    if key=='school':fx+=[{'f':S4+'pen.wav','t':T+L_[1]['t0']+1,'g':-16},{'f':S4+'punch.wav','t':T+L_[2]['t0']+0.3,'g':-18}]
    if key=='scribe':fx+=[{'f':S4+'pen.wav','t':T+0.5,'g':-18},{'f':S4+'rimshot.wav','t':T+L_[2]['t1']+0.1,'g':-14}]
    if key=='kadesh':fx+=[{'f':S4+'horn.wav','t':T+L_[1]['t0'],'g':-16},{'f':S4+'boots_mud.wav','t':T+L_[1]['t0']+1,'g':-18},{'f':S4+'cheer.wav','t':T+L_[2]['t0'],'g':-20},{'f':S4+'rimshot.wav','t':T+L_[3]['t1']+0.1,'g':-14}]
    if key=='temple':fx+=[{'f':SF+'bell.wav','t':T+L_[2]['t0'],'g':-14},{'f':S4+'rimshot.wav','t':T+L_[4]['t1']+0.1,'g':-14}]
    if key=='embalm':fx+=[{'f':S4+'violin.wav','t':T+0.2,'g':-24},{'f':S4+'spray.wav','t':T+L_[1]['t0']+1.5,'g':-18}]
    if key=='vizier':fx+=[{'f':S4+'paper.wav','t':T+L_[1]['t0'],'g':-16},{'f':S4+'typing.wav','t':T+L_[1]['t0']+1,'g':-24}]
    if key=='pharaoh':fx+=[{'f':S4+'reveal.wav','t':T+0.3,'g':-12},{'f':S4+'applause.wav','t':T+L_[1]['t0']+3,'g':-22}]
    if key=='tut':fx+=[{'f':S4+'reveal.wav','t':T+L_[1]['t0']+1,'g':-12}]
    if key=='afterlife':fx+=[{'f':S4+'thunder.wav','t':T+L_[1]['t0']+5,'g':-18},{'f':S4+'violin.wav','t':T+L_[2]['t0'],'g':-20}]
    T+=D;prev_card=False
json.dump(segs,open('/root/v14/r/segs.json','w'));print(len(segs),'total',round(T,1))
spec={'voice':voice,'fx':fx,'music':{'f':'/root/v4/music/march_n.wav','g':-15,'duck':-9}}
mix(spec,T+0.5,'/root/v14/out/mix_raw.wav')
subprocess.run(['ffmpeg','-v','error','-y','-i','/root/v14/out/mix_raw.wav','-af','loudnorm=I=-14:TP=-1.0:LRA=11','-ar','48000','/root/v14/out/mix.wav'])
# captions
COL={'N':'&H00FFFFFF','BOSS':'&H004A5CFF','YOU':'&H00FFD27A','FR':'&H00307AFF','MOM':'&H00C0A0FF','PR':'&H0050C8FF','VIZ':'&H00FFC080','PH':'&H0040D0FF','OLD':'&H00A0FFA0','TEACH':'&H00FF9AD0'}
NAME={'BOSS':'OVERSEER','YOU':'YOU','FR':'YOUR FRIEND','MOM':'MOTHER','PR':'HIGH PRIEST','VIZ':'THE VIZIER','PH':'PHARAOH','OLD':'OLD SCRIBE','TEACH':'TEACHER'}
def ts(x):h=int(x//3600);m=int(x%3600//60);sec=x%60;return f"{h}:{m:02d}:{sec:05.2f}"
ev=[]
for who,t0,ww,words in caps:
    words=[re.sub(r'[^\w\'$,.!?%-]','',x) for x in words]
    groups=[];g=[]
    for k,(w,x) in enumerate(zip(words,ww)):
        g.append(k)
        if len(g)==2 or re.search(r'[.!?,]$',w) or k==len(words)-1:groups.append(g);g=[]
    for g in groups:
        for k in g:
            a=t0+ww[k][0];b=t0+(ww[k+1][0] if k+1<len(ww) and k!=g[-1] else (min(ww[k][1]+0.12,ww[k+1][0]) if k+1<len(ww) else ww[k][1]+0.12))
            txt=' '.join(('{\\c&H0040E0FF&}'+words[m].upper()+'{\\c'+COL[who]+'&}') if m==k else words[m].upper() for m in g)
            ev.append(f"Dialogue: 0,{ts(a)},{ts(b)},Cap,,0,0,0,,{{\\c{COL[who]}&}}{txt}")
            if who in NAME:ev.append(f"Dialogue: 0,{ts(a)},{ts(b)},Nm,,0,0,0,,{{\\c{COL[who]}&}}{NAME[who]}")
hdr="""[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Arial Black,76,&H00FFFFFF,&H00FFFFFF,&H00101010,&H80000000,1,0,0,0,100,100,1,0,1,7,3,2,60,60,70,1
Style: Nm,Arial Black,36,&H00FFFFFF,&H00FFFFFF,&H00101010,&H80000000,1,0,0,0,100,100,2,0,1,5,2,2,60,60,165,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
open('/root/v14/out/subs.ass','w').write(hdr+'\n'.join(ev)+'\n')
