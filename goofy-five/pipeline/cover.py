"""Covers for The Goofy Five: python cover.py covers.json outdir [names...]
Subject cut out of a clip frame (rembg), white outline, burst background, big text, #1 badge."""
import sys,json,math,subprocess,os
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance,ImageChops
try: from rembg import remove,new_session
except ImportError: pass
HERE=os.path.dirname(os.path.abspath(__file__)); EM="/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf"
SES=None
PAL={"red":("#FF3B30","#C81E1E"),"blue":("#1E9BFF","#0A5FD0"),"pink":("#FF4FA3","#D61F7C"),"green":("#22C55E","#0E8F41"),"purple":("#8B5CF6","#5B2BD9"),"orange":("#FF8A1E","#E05A00"),"yellow":("#FFD21F","#FFB000")}
def grab(clip,t):
    p="/tmp/_cov.png"; subprocess.run(["ffmpeg","-v","error","-y","-ss",str(t),"-i",clip,"-frames:v","1",p],check=True); return Image.open(p).convert("RGB")
def burst(W,H,a,b,c):
    im=Image.new("RGB",(W*2,H*2),a); d=ImageDraw.Draw(im); R=3*max(W,H); cx,cy=int(c[0]*W*2),int(c[1]*H*2); n=18
    for i in range(n):
        t=2*math.pi*i/n; u=t+math.pi/n; d.polygon([(cx,cy),(cx+R*math.cos(t),cy+R*math.sin(t)),(cx+R*math.cos(u),cy+R*math.sin(u))],fill=b)
    im=im.resize((W,H),Image.LANCZOS); g=Image.new("L",(W//4,H//4),0); r=min(W,H)//4*.55
    ImageDraw.Draw(g).ellipse([c[0]*W/4-r,c[1]*H/4-r,c[0]*W/4+r,c[1]*H/4+r],fill=130); g=g.filter(ImageFilter.GaussianBlur(r*.45)).resize((W,H))
    return Image.composite(Image.new("RGB",(W,H),"#FFF6C8"),im,g)
def grow(m,k):
    s=max(1,m.width//500); q=m.resize((m.width//s,m.height//s)); r=max(1,k//s)
    for _ in range(r//2+1): q=q.filter(ImageFilter.MaxFilter(5))
    return q.resize(m.size,Image.LANCZOS).point(lambda v:255 if v>110 else 0).filter(ImageFilter.GaussianBlur(1.5))
def text(im,lines,cx,y,w,rot=-4,c_cap=.29):
    """Lines of [text,colour], each fitted to width w."""
    F=HERE+"/Anton-Regular.ttf"; L=Image.new("RGBA",im.size,(0,0,0,0)); d=ImageDraw.Draw(L)
    for s,col in lines:
        z=int(w*c_cap)
        while ImageFont.truetype(F,z).getlength(s)>w: z-=4
        f=ImageFont.truetype(F,z); b=d.textbbox((cx,y),s,font=f,anchor="mt"); k=max(8,z//12)
        d.text((cx+k//2,y+k),s,font=f,anchor="mt",fill="black",stroke_width=k,stroke_fill="black"); d.text((cx,y),s,font=f,anchor="mt",fill=col,stroke_width=k,stroke_fill="black"); y=b[3]+k*2+w//45
    im.paste(L.rotate(rot,resample=Image.BICUBIC,center=(cx,y//2)),(0,0),L.rotate(rot,resample=Image.BICUBIC,center=(cx,y//2)))
def emoji(im,e,x,y,s,rot=0):
    t=Image.new("RGBA",(136,136),(0,0,0,0)); ImageDraw.Draw(t).text((68,68),e,font=ImageFont.truetype(EM,109),embedded_color=True,anchor="mm")
    t=t.resize((s,s),Image.LANCZOS).rotate(rot,resample=Image.BICUBIC,expand=True); im.paste(t,(int(x-t.width/2),int(y-t.height/2)),t)
def arrow(im,x0,y0,x1,y1,w=46):
    """Red arrow with a white outline from (x0,y0) to its tip (x1,y1)."""
    a=math.atan2(y1-y0,x1-x0); L=math.hypot(x1-x0,y1-y0); h=w*2.6
    P=[(0,-w*.55),(L-h,-w*.75),(L-h,-w*1.7),(L,0),(L-h,w*1.7),(L-h,w*.75),(0,w*.55)]
    q=[(x0+x*math.cos(a)-y*math.sin(a),y0+x*math.sin(a)+y*math.cos(a)) for x,y in P]; d=ImageDraw.Draw(im)
    for k,c in ((44,"black"),(28,"white")): d.line(q+q[:2],fill=c,width=k,joint="curve"); d.polygon(q,fill=c)
    d.polygon(q,fill="#FF2A1F")
def scene(f,W,H,b,cut):
    """Full-bleed frame: sharp when it is the whole picture, blurred and tinted behind a cut-out subject."""
    k=max(W/f.width,H/f.height); g=f.resize((int(f.width*k)+1,int(f.height*k)+1),Image.LANCZOS); l,t=(g.width-W)//2,(g.height-H)//2; g=g.crop((l,t,l+W,t+H))
    if cut: g=Image.blend(g.resize((W//8,H//8)).filter(ImageFilter.GaussianBlur(4)).resize((W,H),Image.BICUBIC),Image.new("RGB",(W,H),b),.42)
    m=Image.linear_gradient("L").resize((W,H)).rotate(180).point(lambda v:max(0,v-120)*(1.25 if not cut else .8)); g.paste("black",(0,0),m); return g
def badge(im,x,y,r,s="#1"):
    d=ImageDraw.Draw(im); d.ellipse([x-r-10,y-r-10,x+r+10,y+r+10],fill="black"); d.ellipse([x-r,y-r,x+r,y+r],fill="#FFD21F",outline="white",width=max(6,r//12))
    d.text((x,y),s,font=ImageFont.truetype(HERE+"/Anton-Regular.ttf",int(r*(1.05 if len(s)<3 else .72))),fill="black",anchor="mm")
def make(c,out):
    global SES
    W,H=(1280,720) if c.get("wide") else (1080,1920); f=grab(c["clip"],c["t"]); w,h=f.size
    x0,y0,x1,y1=c.get("box",[0,0,1,1]); f=f.crop((int(x0*w),int(y0*h),int(x1*w),int(y1*h)))
    f=ImageEnhance.Contrast(ImageEnhance.Color(f).enhance(1.25)).enhance(1.08)
    a,b=PAL[c["bg"]]; at=c.get("at",[.5,.64]); im=scene(f,W,H,b,c.get("cut",True)) if c.get("scene") else burst(W,H,a,b,at)
    if c.get("cut",True):
        SES=SES or new_session("isnet-general-use"); m=remove(f,session=SES,only_mask=True).convert("L"); m=m.point(lambda v:0 if v<40 else min(255,int(v*1.15)))
        bb=m.point(lambda v:255 if v>128 else 0).getbbox(); f=f.crop(bb); m=m.crop(bb); th=c.get("size",.66)*H; k=min(th/f.height,c.get("maxw",1.05)*W/f.width); sz=(int(f.width*k),int(f.height*k))
        f=f.resize(sz,Image.LANCZOS); m=m.resize(sz,Image.LANCZOS); p=40; o=Image.new("L",(sz[0]+2*p,sz[1]+2*p),0); o.paste(m,(p,p)); s=Image.new("RGB",o.size,"white"); s.paste(f,(p,p),m); g=grow(o,18)
        s=s.rotate(c.get("rot",0),resample=Image.BICUBIC,expand=True); g=g.rotate(c.get("rot",0),resample=Image.BICUBIC,expand=True)
        x=int(at[0]*W-s.width/2); y=int(at[1]*H-s.height/2)
        if c.get("floor"): y=H-s.height+p+4
        sh=Image.new("L",(W,H),0); sh.paste(g,(x+16,y+22)); sh=sh.resize((W//4,H//4)).filter(ImageFilter.GaussianBlur(5)).resize((W,H)).point(lambda v:v*6//10); im.paste("black",(0,0),sh); im.paste(s,(x,y),g)
    elif not c.get("scene"):
        k=max(W*.9/f.width,H*.6/f.height); f=f.resize((int(f.width*k),int(f.height*k)),Image.LANCZOS); cw,ch=int(W*.9),int(H*.6); l,t=(f.width-cw)//2,(f.height-ch)//2; f=f.crop((l,t,l+cw,t+ch))
        q=Image.new("RGBA",(cw+28,ch+28),"white"); q.paste(f,(14,14)); q=q.rotate(c.get("rot",3),resample=Image.BICUBIC,expand=True); im.paste(q,(int(at[0]*W-q.width/2),int(at[1]*H-q.height/2)),q)
    tx=c.get("tx",.5)*W; text(im,c["text"],tx,int(c.get("ty",.1)*H),c.get("tw",.86)*W,c.get("trot",4))
    if c.get("arrow"): arrow(im,*[v*q for v,q in zip(c["arrow"],(W,H,W,H))])
    for e in c.get("emoji",[]): emoji(im,e[0],e[1]*W,e[2]*H,int(e[3]*min(W,H)),e[4] if len(e)>4 else 0)
    if c.get("badge"): badge(im,int(c["badge"][0]*W),int(c["badge"][1]*H),int(.11*min(W,H)),c.get("btext","#1"))
    q=90
    while True:
        im.save(out,quality=q)
        if os.path.getsize(out)<1.9e6: break
        q-=5
if __name__=="__main__":
    C=json.load(open(sys.argv[1])); os.makedirs(sys.argv[2],exist_ok=True)
    for n in sys.argv[3:] or C: make(C[n],f"{sys.argv[2]}/{n}.jpg")
