import json,subprocess,re
s=json.load(open('/root/v14/r/segs.json'));off=[0]
for x in s:off.append(off[-1]+x['d'])
F='/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
SH=[('hook',[0],'THE FIRST STRIKE','EGYPT · 1157 BC',"Why Pyramid Workers Went on the First Strike in History #shorts"),
 ('farmer',[2,3,4],'FARMER','9 IN 10 EGYPTIANS','Your Life as an Ancient Egyptian Farmer #shorts'),
 ('builder',[5,6],'PYRAMID BUILDER','NOT SLAVES','Who Really Built the Pyramids? #shorts'),
 ('beer',[7],'TOMB BUILDER','PAID IN BEER','Why Pyramid Builders Were Paid in Beer #shorts'),
 ('school',[8,9],'SCRIBE SCHOOL','STARTS AT AGE 10','Your Life at Ancient Egyptian Scribe School #shorts'),
 ('soldier',[11,12],'SOLDIER','KADESH · 1274 BC','Your Life as an Ancient Egyptian Soldier #shorts'),
 ('priest',[13,14],'PRIEST','SHAVED EVERY 2 DAYS','Why Egyptian Priests Shaved Their Whole Body #shorts'),
 ('mummy',[15],'MUMMY MAKER','70 DAYS','How Egyptians Made a Mummy in 70 Days #shorts'),
 ('pharaoh',[18,19],'PHARAOH','THE LIVING GOD','Your Life as an Egyptian Pharaoh #shorts'),
 ('tut',[20],'TUTANKHAMUN','KING AT 9','Why Tutankhamun Became King at 9 #shorts'),
 ('afterlife',[21],'THE AFTERLIFE','HEART vs FEATHER','What Happened to Egyptians After They Died? #shorts')]
def ts(x):h=int(x//3600);m=int(x%3600//60);sec=x%60;return f"{h}:{m:02d}:{sec:05.2f}"
def pt(a):h,m,sec=a.split(':');return int(h)*3600+int(m)*60+float(sec)
ev=[l for l in open('/root/v14/out/subs.ass') if l.startswith('Dialogue')]
hdr=open('/root/v14/out/subs.ass').read().split('[Events]')[0].replace('PlayResX: 1920','PlayResX: 1080').replace('PlayResY: 1080','PlayResY: 1920')
hdr=hdr.replace('Cap,Arial Black,76','Cap,Arial Black,84').replace(',60,60,70,1',',50,50,330,1').replace('Nm,Arial Black,36','Nm,Arial Black,40').replace(',60,60,165,1',',50,50,440,1')
CTA='/root/v14/out/cta.wav';CD=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',CTA],capture_output=True,text=True).stdout)+0.6
meta=[]
import os
ONLY=os.environ.get('ONLY')
for name,ids,l1,l2,title in SH:
    if ONLY and name!=ONLY: meta.append({'name':name,'title':title}); continue
    a,b=off[ids[0]],off[ids[-1]+1];D=b-a;TT=D+CD
    L=[]
    for e in ev:
        p=e.split(',',9);t0,t1=pt(p[1]),pt(p[2])
        if t0>=a-0.01 and t1<=b+0.01:p[1]=ts(t0-a);p[2]=ts(t1-a);L.append(','.join(p))
    open(f'/root/v14/out/{name}.ass','w').write(hdr+'[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n'+''.join(L))
    fs2=min(96,int(1000/(len(l2)*0.62)))
    vf=(f"[0:v]crop=1440:1080:240:0,scale=1080:810,tpad=stop_mode=clone:stop_duration={CD}[v];color=c=0x24160c:s=1080x1920:r=30:d={TT}[bg];[bg][v]overlay=0:470:shortest=1[o];"
        f"[o]drawtext=expansion=none:fontfile={F}:text='{l1}':fontsize=74:fontcolor=white:x=(w-tw)/2:y=190:borderw=6:bordercolor=0x1f1726,"
        f"drawtext=expansion=none:fontfile={F}:text='{l2}':fontsize={fs2}:fontcolor=0xffd34d:x=(w-tw)/2:y=290:borderw=7:bordercolor=0x1f1726,"
        f"drawtext=expansion=none:fontfile={F}:text='WATCH THE FULL VIDEO':fontsize=66:fontcolor=white:x=(w-tw)/2:y=1560:box=1:boxcolor=0xc8333a:boxborderw=26:enable='gte(t,{D})',"
        f"ass=/root/v14/out/{name}.ass[out]")
    af=f"[1:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=out:st={D-0.4}:d=0.4[m];[2:a]adelay={int(D*1000+300)}|{int(D*1000+300)},aresample=48000[c];[m][c]amix=inputs=2:normalize=0:duration=longest[aout]"
    cmd=['ffmpeg','-y','-loglevel','error','-ss',str(a),'-t',str(D),'-i','/root/v14/out/video.mp4','-i','/root/v14/out/mix.wav','-i',CTA,'-filter_complex',vf+';'+af,'-map','[out]','-map','[aout]','-t',str(TT),'-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',f'/root/v14/out/sh_{name}.mp4']
    subprocess.run(cmd,check=True);meta.append({'name':name,'title':title,'dur':round(TT,1)});print(name,round(TT,1))
json.dump(meta,open('/root/v14/out/shorts_meta.json','w'),indent=1)
