import json
s=json.load(open('/root/v14/r/segs.json'));off=[0]
for x in s:off.append(off[-1]+x['d'])
def m(t):t=int(t);return f"{t//60}:{t%60:02d}"
CH=[(0,'The first strike in history'),(2,'Farmer: the Nile flood and the tax man'),(5,'Tomb builder: who really built the pyramids'),(8,'Scribe: school at age 10'),(11,'Soldier: the Battle of Kadesh'),(13,'Priest: temples and mummies'),(16,'Vizier: running the country'),(18,'Pharaoh: the living god'),(20,'Tutankhamun'),(21,'The afterlife: heart vs feather'),(22,'Where would you end up?')]
desc=("What was life actually like at every rank of Ancient Egypt? "
"Start as a farmer waiting for the Nile flood and hiding from the tax collector, haul stone as a pyramid builder paid in bread and beer, "
"survive scribe school, fight at Kadesh, shave your whole body as a priest, run the country as vizier and finally rule as a pharaoh, a living god. "
"Then find out what happened after you died.\n\nChapters:\n"
+"\n".join(f"{m(off[i])} {n}" for i,n in CH)+
"\n\nMore \"every rank\" videos:\nUS Coast Guard https://youtu.be/zjtYxX_-tnU\nUS Navy https://youtu.be/mC5_YjPFLec\nUS Marines https://youtu.be/wRFiZtx6Z_k\nUS Air Force https://youtu.be/--iO7kDGqzg\n\n"
"Dates and numbers are approximate; historians still argue about many of them. Details are simplified for storytelling. Animation and voices are AI-assisted.\n\n#ancientegypt #history #pharaoh")
SH=[('hook',"Why Pyramid Workers Went on the First Strike in History #shorts"),('farmer','Your Life as an Ancient Egyptian Farmer #shorts'),('builder','Who Really Built the Pyramids? #shorts'),('beer','Why Pyramid Builders Were Paid in Beer #shorts'),('school','Your Life at Ancient Egyptian Scribe School #shorts'),('soldier','Your Life as an Ancient Egyptian Soldier #shorts'),('priest','Why Egyptian Priests Shaved Their Whole Body #shorts'),('mummy','How Egyptians Made a Mummy in 70 Days #shorts'),('pharaoh','Your Life as an Egyptian Pharaoh #shorts'),('tut','Why Tutankhamun Became King at 9 #shorts'),('afterlife','What Happened to Egyptians After They Died? #shorts')]
sh=[{'name':'sh_'+n,'title':t} for n,t in SH]
json.dump({'title':'Your Life at Every Rank of Ancient Egypt','description':desc,'tags':['ancient egypt','every rank','egyptian social classes','pharaoh','pyramids','history','your life as','mummy','tutankhamun'],'shorts':sh,'shorts_hashtags':'#shorts #ancientegypt #history'},open('/root/v14/out/meta.json','w'),indent=1,ensure_ascii=False)
print(desc)
