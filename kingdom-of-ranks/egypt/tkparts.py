import json,subprocess
s=json.load(open('/root/v14/r/segs.json'));off=[0]
for x in s:off.append(off[-1]+x['d'])
F='/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
def ts(x):h=int(x//3600);m=int(x%3600//60);sec=x%60;return f"{h}:{m:02d}:{sec:05.2f}"
def pt(a):h,m,sec=a.split(':');return int(h)*3600+int(m)*60+float(sec)
ev=[l for l in open('/root/v14/out/subs.ass') if l.startswith('Dialogue')]
hdr=open('/root/v14/out/subs.ass').read().split('[Events]')[0].replace('PlayResX: 1920','PlayResX: 1080').replace('PlayResY: 1080','PlayResY: 1920')
hdr=hdr.replace('Cap,Arial Black,76','Cap,Arial Black,84').replace(',60,60,70,1',',50,50,330,1').replace('Nm,Arial Black,36','Nm,Arial Black,40').replace(',60,60,165,1',',50,50,440,1')
P=[(0,4,'FARMERS & TAXES'),(5,7,'PYRAMID BUILDERS'),(8,10,'SCRIBES'),(11,15,'SOLDIERS & PRIESTS'),(16,19,'VIZIER & PHARAOH'),(20,22,'TUT & THE AFTERLIFE')]
N=len(P);H=1.8
for k,(i,j,sub) in enumerate(P,1):
    a,b=off[i],off[j+1];D=b-a;last=k==N;TT=D+(0 if last else H)
    L=[]
    for e in ev:
        p=e.split(',',9);t0,t1=pt(p[1]),pt(p[2])
        if t0>=a-0.01 and t1<=b+0.01:p[1]=ts(t0-a);p[2]=ts(t1-a);L.append(','.join(p))
    open(f'/root/v14/out/tk{k}.ass','w').write(hdr+'[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n'+''.join(L))
    end='' if last else f"drawtext=expansion=none:fontfile={F}:text='PART {k+1} ON MY PAGE':fontsize=70:fontcolor=white:x=(w-tw)/2:y=1560:box=1:boxcolor=0xc8333a:boxborderw=26:enable='gte(t,{D})',"
    vf=(f"[0:v]crop=1440:1080:240:0,scale=1080:810,tpad=stop_mode=clone:stop_duration={0 if last else H}[v];color=c=0x24160c:s=1080x1920:r=30:d={TT}[bg];[bg][v]overlay=0:470:shortest=1[o];"
        f"[o]drawtext=expansion=none:fontfile={F}:text='ANCIENT EGYPT RANKS':fontsize=76:fontcolor=white:x=(w-tw)/2:y=170:borderw=6:bordercolor=0x1f1726,"
        f"drawtext=expansion=none:fontfile={F}:text='PART {k}/{N}':fontsize=96:fontcolor=0xffd34d:x=(w-tw)/2:y=275:borderw=7:bordercolor=0x1f1726,"
        f"{end}ass=/root/v14/out/tk{k}.ass[out]")
    af=f"[1:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=out:st={D-0.4}:d=0.4,apad=pad_dur={0 if last else H}[aout]"
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(a),'-t',str(D),'-i','/root/v14/out/video.mp4','-i','/root/v14/out/mix.wav','-filter_complex',vf+';'+af,'-map','[out]','-map','[aout]','-t',str(TT),'-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',f'/root/v14/out/tk_part{k}.mp4'],check=True)
    print(k,round(TT,1),sub)
