import json,re,sys
s=json.load(open('/root/v14/r/segs.json'));off=[0]
for x in s:off.append(off[-1]+x['d'])
G={'g2':[1,2,3,4],'g3':[5,6,7],'g4':[8,9,10],'g5':[11,12,13,14],'g6':[15,16,17,18],'g7':[19,20],'g8':[21,22]}
COL={'N':'#ffffff','FR':'#ffb070','MOM':'#ffc0e0','BOSS':'#ff8a7a','YOU':'#9fe0ff','TEACH':'#ffa0d8','PR':'#ffd870','VIZ':'#b0ffb0','PH':'#ffd84a','OLD':'#c8ffa0'}
for g,ids in G.items():
    G0=off[ids[0]];caps=[]
    for i in ids:
        x=s[i]
        if x['type']!='scene':continue
        for j,l in enumerate(x['lines']):
            w=json.load(open(f'/root/v14/vo/{i:02d}_{j}.json'));w=[q for q in w if not q[0].startswith('[')]
            words=[re.sub(r'[^\w\'$,.!?%-]','',q[0]) for q in w];tt=[(q[1],q[2]) for q in w]
            W=[];Tm=[]
            for a,b in zip(words,tt):
                if W and W[-1].isdigit() and a.strip('.,').isdigit() and len(W[-1])==2:W[-1]+=a;Tm[-1]=(Tm[-1][0],b[1])
                else:W.append(a);Tm.append(b)
            gg=[]
            for k,(a,b) in enumerate(zip(W,Tm)):
                gg.append(k)
                if len(gg)==2 or re.search(r'[.!?,]$',a) or k==len(W)-1:
                    t0=off[i]-G0+l['t0']+Tm[gg[0]][0];t1=off[i]-G0+l['t0']+Tm[gg[-1]][1]
                    caps.append([' '.join(W[m].upper().strip(',.') for m in gg),round(t0,2),round(t1+.12,2),COL.get(l.get('who') or '', '#ffffff')]);gg=[]
    json.dump(caps,open(f'/root/e3d/caps-{g}.json','w'))
    print(g,round(G0,2),round(off[ids[-1]+1]-G0,2),len(caps))
