import subprocess
from PIL import Image,ImageDraw
from render import emoji,F
def g(c,t,x,y,w,h):
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i',f'/tmp/clips/{c}.mp4','-vf',f'crop={w}:{h}:{x}:{y},eq=contrast=1.1:saturation=1.35:brightness=0.03','-frames:v','1','g.png']); return Image.open('g.png').convert('RGB')
W,H,T=1280,720,212; im=Image.new('RGB',(W,H),'white'); d=ImageDraw.Draw(im)
spec=[('18242544',45.3,40,60,900,430),('6000759',3,60,420,940,440),('855029',9.7,620,0,800,410)]; x=0
for c,t,sx,sy,cw,w in spec:
    h=H-T; im.paste(g(c,t,sx,sy,cw,int(cw*h/w)).resize((w,h),Image.LANCZOS),(x,T)); x+=w
for xx in(430,870): d.rectangle((xx-5,T,xx+5,H),fill='white')
def line(y,parts,s):
    f=F(s); X=(W-sum(f.getlength(t) for t,_ in parts))/2
    for t,c in parts: d.text((X,y),t,font=f,fill=c,anchor='lm'); X+=f.getlength(t)
line(58,[('RANKING CAT ','#111'),('SUSPECTS','#E5261B')],104); line(156,[('WHO ATE MY ','#111'),('SANDWICH?','#1463FF')],104)
for n,xx,c in[('20',20,'#FF9440'),('7',450,'#FFFFFF'),('1',890,'#FFD21F')]: d.text((xx,640),'#'+n,font=F(140),fill=c,stroke_width=11,stroke_fill='black',anchor='lm')
im.save('thumb.jpg',quality=92)
