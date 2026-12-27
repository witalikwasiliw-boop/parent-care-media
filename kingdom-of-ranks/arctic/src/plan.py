import json,subprocess,sys
sys.path.insert(0,'/root/v4');sys.path.insert(0,"/root/v19")
import script
from mix import mix
def dur(p):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True).stdout)
S4='/root/v4/sfxn/';SF='/root/v5/sfx/';X='/root/v19/sfx/'
AMB={'hook':(S4+'wind.wav',-26),'drop':(SF+'ocean.wav',-30),'dark':(S4+'wind.wav',-24),'winter':(X+'crackle.wav',-30),'light':(S4+'wind.wav',-32),'may':(S4+'wind.wav',-32),'wait':(SF+'ocean.wav',-32),'surrender':(SF+'ocean.wav',-30),'after':(S4+'wind.wav',-32),'lessons':(X+'crackle.wav',-32)}
segs=[];voice=[];fx=[];T=0;prev_card=False
for i,s in enumerate(script.SEG):
    if s[0]=='card':
        d=3.4;segs.append({'type':'card','num':s[1],'title':s[2],'pay':s[3],'icon':s[4],'d':d})
        fx+=[{'f':S4+'whoosh.wav','t':T,'g':-10},{'f':X+'glass.wav','t':T+.5,'g':-14},{'f':S4+'tick.wav','t':T+1.5,'g':-16}]
        T+=d;prev_card=True;continue
    key=s[1];t=0.4 if not prev_card else 0.55;lines=[]
    for j,(who,txt) in enumerate(s[2]):
        a=f'/root/v19/vo/{i:02d}_{j}.mp3';w=json.load(open(a[:-4]+'.json'));d=dur(a)
        ww=[[x[1],x[2]] for x in w if not x[0].startswith('[')]
        lines.append({'who':who,'t0':round(t,3),'t1':round(t+d,3),'w':ww})
        voice.append({'f':a,'t':T+t,'g':0,'distant':who=='HQ'})
        t+=d+(0.35 if who!=s[2][min(j+1,len(s[2])-1)][0] else 0.25)
    D=round(t+0.4,3);segs.append({'type':'scene','key':key,'d':D,'intro':prev_card,'lines':lines})
    a=AMB.get(key)
    if a:fx.append({'f':a[0],'t':T,'g':a[1],'loop':D})
    L_=lines;q=lambda j,o=0:T+L_[j]['t0']+o
    E={'hook':lambda:[(X+'morse',q(0,0),-20),(X+'snowsteps',q(1,2),-18),(S4+'reveal.wav',q(2,4),-18)],
       'drop':lambda:[(S4+'horn.wav',q(0,1),-22),(X+'putt',q(0,3),-30),(S4+'boots_mud.wav',q(2,4),-22),(S4+'fabric.wav',q(3),-20),(X+'pop',q(4,4),-18),(S4+'horn.wav',q(5,1),-24)],
       'dark':lambda:[(S4+'wind.wav',q(0),-26),(X+'growl',q(1,4),-12),(X+'snowsteps',q(4,1),-18),(S4+'door.wav',q(4,0.3),-22),(X+'morse',q(4,5),-18)],
       'winter':lambda:[(X+'glass',q(1,1),-20),(S4+'paper.wav',q(3,2),-22),(X+'pingpong',q(5,2),-16),(X+'pop',q(6,0.8),-14),(S4+'wind.wav',q(7),-22)],
       'light':lambda:[(S4+'reveal.wav',q(0),-16),(X+'morse',q(1,1),-16),(S4+'beep.wav',q(2),-22)],
       'may':lambda:[(X+'morse',q(0),-18),(S4+'boom.wav',q(1,4),-14),(S4+'boom.wav',q(1,5),-16),(S4+'typing.wav',q(2,1),-24)],
       'wait':lambda:[(SF+'gull.wav',q(0,2),-24),(X+'snowsteps',q(1,2),-18),(X+'growl',q(2,0.5),-14),(X+'morse',q(4,0.5),-18)],
       'surrender':lambda:[(X+'putt',q(0,2),-20),(S4+'horn.wav',q(0,5),-24),(X+'glass',q(2,1),-18),(S4+'click.wav',q(2,7),-16),(S4+'reveal.wav',q(4,1),-16)],
       'after':lambda:[(S4+'horn.wav',q(0,1),-24),(S4+'click.wav',q(1,5),-18),(S4+'reveal.wav',q(2,4),-16)],
       'lessons':lambda:[(S4+'tick.wav',q(1),-18),(S4+'tick.wav',q(2),-18),(S4+'reveal.wav',q(3,1),-18)]}
    fx+=[{'f':(f if f.endswith('.wav') else f+'.wav'),'t':tt,'g':g} for f,tt,g in E[key]()]
    T+=D;prev_card=False
json.dump(segs,open('/root/v19/r/segs.json','w'));print(len(segs),'total',round(T,1))
spec={'voice':voice,'fx':fx,'music':{'f':'/root/v19/music/arctic_bed.wav','g':-18,'duck':-8}}
mix(spec,T+0.5,'/root/v19/out/mix_raw.wav')
subprocess.run(['ffmpeg','-v','error','-y','-i','/root/v19/out/mix_raw.wav','-af','loudnorm=I=-14:TP=-1.0:LRA=11','-ar','48000','/root/v19/out/mix.wav'])
