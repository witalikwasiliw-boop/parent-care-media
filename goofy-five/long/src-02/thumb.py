import subprocess
from PIL import Image,ImageDraw,ImageFont
from render import emoji,F
def g(c,t,x,y,w,h):
    f='/tmp/L2/g.png'; subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i',f'/tmp/clips/{c}.mp4','-vf',f'crop={w}:{h}:{x}:{y},eq=contrast=1.1:saturation=1.35:brightness=0.02','-frames:v','1',f]); return Image.open(f).convert('RGB')
W,H,T=1280,720,212; im=Image.new('RGB',(W,H),'white'); d=ImageDraw.Draw(im)
cw=[400,470,410]; x=0
spec=[('8257296',5.35,1000,8,0),('5729492',2.2,30,330,1),('36606406',3,60,420,0)]
# widths of the source crops
sw=[840,1000,960]; col=['#FF4B3E','#FFD21F','#34C759']
for i,(c,t,sx,sy,_) in enumerate(spec):
    w=cw[i]; h=H-T; cwid=sw[i]; ch=int(cwid*h/w); p=g(c,t,sx,sy,cwid,ch).resize((w,h),Image.LANCZOS); im.paste(p,(x,T)); x+=w
x=0
for w in cw[:-1]: x+=w; d.rectangle((x-5,T,x+5,H),fill='white')
def line(y,parts,s):
    f=F(s); X=(W-sum(f.getlength(t) for t,_ in parts))/2
    for t,c in parts: d.text((X,y),t,font=f,fill=c,anchor='lm'); X+=f.getlength(t)
line(58,[('RANKING THE ','#111'),('FUNNIEST','#E5261B')],104); line(156,[('ANIMALS AT ','#111'),('THE DOCTOR','#1463FF')],104)
im=im.convert('RGBA')
for k,(n,xx,c) in enumerate([('19',62,'#FF9440'),('1',462,'#FFD21F'),('7',932,'#FFFFFF')]):
    ImageDraw.Draw(im).text((xx-40,635),'#'+n,font=F(140),fill=c,stroke_width=11,stroke_fill='black',anchor='lm')
im.convert('RGB').save('/tmp/L2/thumb.jpg',quality=92)
