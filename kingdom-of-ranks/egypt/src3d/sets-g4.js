import * as E from './egkit.js';const {T,mkSet,mat,box,cyl,skyCanvas,toTex,paint,ss,clamp,INK,eg,H,CROSS,DOWN,HIPS,POINT,FIST,PULL,HOLD,UP2,textCard,palm,cliffs,desertGround,column,glyphTex,stick,shard,papyrus,brush,human,water,reeds,sickle}=E;
import {tl} from './egmain.js';export const G0=237.352;const A=tl(G0);
export const sets={};
E.cardSet(sets,[['SCRIBE','THE EDUCATED FEW · no heavy work, ever','SCRIBE',A(8),A(8,null,1)]]);
const KID=(S,o,p,oo={})=>S.card(800,1200,820,(x,t)=>human(x,typeof o=='function'?o(t):o,t),{p,...oo});
function awning(S,p,w=6,d=3.4,h=2.6,col='#f4ecd6'){const m=mat('#8a5a32');for(const a of[-1,1])for(const b of[-1,1])S.add(cyl(.06,.07,h,m,8),[p[0]+a*w/2,h/2,p[2]+b*d/2]);const c=box(w+.4,.06,d+.4,mat(toTex(E.cloth(4,col,{seams:6}))));S.add(c,[p[0],h,p[2]])}
// school courtyard
{const S=sets.school=mkSet({sky:skyCanvas([[0,'#2a6ad8'],[.3,'#5aaef2'],[.5,'#fff0d0'],[1,'#ffe8c0']],{clouds:6,seed:51}),fog:['#ffe4c0',26,110],hemi:['#d0d8ff','#d8a070',.72],sun:['#fff0cc',.7,[8,12,8]],sz:14});
 desertGround(S,33);S.add(box(24,4,1,mat(toTex(glyphTex(13),4,1))),[0,2,-6]);[-8,-4,4,8].forEach(x=>column(S,[x,0,-4.6],4.6,.42,mat(toTex(glyphTex(80+x,'#e4bb7e',512,1024,{cols:3}),2,1)),mat('#e9c48c')));
 awning(S,[0,0,0],7,4);palm(S,[-11,0,2]);palm(S,[11,0,1]);
 for(let i=0;i<14;i++)E.sack(S,[-9+i*1.4,0,-5],.5);
 const tl0=A(9,2,0),tl1=A(9,2,1),yl0=A(9,3,0),yl1=A(9,3,1);
 [[-2.4,.6],[-1.2,.3],[1.0,.5],[2.2,.8],[-.1,1.4]].forEach(([x,z],i)=>KID(S,t=>eg(i+1,{hat:i%2?'bald':'wig',arms:HOLD(shard),f:{eye:t>tl0&&t<tl1?'wide':'side',ly:2,lx:i%2?2:-2,mouth:t>tl0&&t<tl1?'frown':'flat',brow:t>tl0&&t<tl1?.8:-.3,sweat:t>tl0&&t<tl1,turn:x<0?.4:-.4}}),[x,0,z],{res:.75}));
 KID(S,t=>{const c=t>yl0&&t<yl1;return eg(4,{hat:'bald',arms:c?UP2(t):HOLD(shard),f:{eye:c?'wide':'side',ly:2,mouth:c?'talk':'flat',brow:c?.8:-.4,turn:.3,sweat:c}})},[.2,0,2.3],{res:1,fps:30});
 H(S,t=>{const y=t>tl0&&t<tl1;return eg(5,{hat:'wig',collar:'#2f7a5a',kilt:null,robe:'#f4ecd6',arms:y?[{s:-1,x:-150,y:850},{s:1,x:150+Math.sin(t*9)*40,y:260,e:[260,420],item:stick}]:[{s:-1,x:-120,y:800,e:[-230,640]},{s:1,x:150,y:620,e:[250,720],item:stick}],tilt:y?Math.sin(t*4)*.04:0,f:{eye:y?'wide':'squint',mouth:y?'talk':'frown',brow:-1,turn:-.5}})},[3.4,0,1.6],{res:1,fps:30});
 textCard(S,'~1 IN 100',[-1.6,1.5,3.4],A(9,0,0)+3,'#b8402e',900,160,'COULD READ AND WRITE',A(9,1,0),1.4);
 textCard(S,'SCHOOL AT AGE 10',[-1.6,1.4,3.0],A(9,1,0)+.6,'#2b4f9a',1000,120,'COPYING ON BROKEN POTTERY',A(9,2,0),1.3);
 // the bird sign + homework
 S.card(900,700,500,(x,t)=>{const k=ss(yl0+1,yl0+1.3,t);x.translate(450,350);x.scale(k,k);x.fillStyle='#f2e2b0';x.strokeStyle=INK;x.lineWidth=14;x.beginPath();x.roundRect(-380,-280,760,560,30);x.fill();x.stroke();x.lineWidth=10;x.fillStyle='#2b4f9a';x.beginPath();x.moveTo(-150,120);x.quadraticCurveTo(-60,-140,120,-100);x.lineTo(200,-140);x.lineTo(130,-40);x.quadraticCurveTo(60,100,-150,120);x.fill();x.stroke();x.fillStyle='#b8402e';x.font='900 110px Inter';x.textAlign='center';x.fillText('= ? ? ?',0,240)},{p:[1.5,1.0,2.8],shadow:false,foot:0,face:1,fps:15,show:t=>t>yl0+1&&t<yl1+.2});
 S.card(1100,800,420,(x,t)=>{const k=ss(A(9,4,0)+.3,A(9,4,0)+.6,t);x.translate(550,400);x.scale(k,k);x.rotate(-.05);x.beginPath();x.moveTo(-450,-260);x.lineTo(420,-330);x.lineTo(500,250);x.lineTo(-380,320);x.closePath();x.fillStyle='#d88a5a';x.fill();x.strokeStyle=INK;x.lineWidth=16;x.stroke();x.strokeStyle=INK;x.lineWidth=9;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-360,-180+i*95);for(let j=0;j<9;j++)x.lineTo(-360+j*90,-190+i*95+(j%2?-18:14));x.stroke()}x.strokeStyle='#d8283c';x.lineWidth=14;x.beginPath();x.ellipse(120,-90,90,46,0,0,7);x.moveTo(-200,110);x.lineTo(-60,30);x.moveTo(-200,30);x.lineTo(-60,110);x.stroke()},{p:[0,1.0,1.8],shadow:false,foot:0,face:1,fps:15,show:t=>t>A(9,4,0)+.3});
}
// scribe in the shade by the fields
{const S=sets.shade=mkSet({sky:skyCanvas([[0,'#1c66d0'],[.3,'#58a8f0'],[.5,'#fff4d8'],[1,'#fff0d0']],{clouds:7,seed:61}),fog:['#fff0d8',30,130],hemi:['#cfe0ff','#a08858',.74],sun:['#fff4cc',.8,[-10,14,9]],sz:16});
 S.add(E.ground(E.dirt(41,'#8a9a3e','#6a7a2e','#a8b84e',{peb:20}),22));water(S,-.05,[140,24],[0,0,-16],'#4f8aa8');reeds(S,[[-8,-3.5,1.2],[-3,-3.8,1],[2,-3.6,1.2],[7,-3.4,1.1]]);
 [[-12,-5],[-6,-6],[9,-5],[14,-4]].forEach(([x,z])=>palm(S,[x,0,z]));awning(S,[-2,0,1],4,3.2,2.5,'#e8dcc0');E.table(S,[-2,0,1.3],1.8,.9,.7);
 for(let i=0;i<5;i++)E.sack(S,[-.4+i*.5,0,2.4],.7);
 const sc=A(10);
 H(S,t=>eg(4,{hat:'wig',collar:'#2b4f9a',arms:[{s:-1,x:-150,y:850},{s:1,x:150,y:620+Math.sin(t*5)*15,e:[250,720],item:brush}],f:{eye:t>A(10,2,0)?'side':'happy',lx:2,mouth:t>A(10,2,0)?'smirk':'smile',up:.4,turn:.2}}),[-2.2,0,1.9],{res:1,fps:30});
 // sweating workers in the sun
 [[2.6,.4],[4.2,1.4],[6,0]].forEach(([x,z],i)=>H(S,t=>eg(i+6,{arms:[{s:-1,x:-150,y:850},{s:1,x:200+Math.sin(t*3+i)*60,y:560+Math.cos(t*3+i)*80,e:[260,700],item:sickle}],f:{eye:'squint',mouth:'frown',brow:-.8,sweat:1,turn:-.4}}),[x,0,z],{res:.8}));
 H(S,t=>eg(1,{hat:'wig',arms:HIPS,f:{eye:'squint',mouth:t>A(10,2,0)&&t<A(10,2,1)?'talk':'smirk',brow:-.7,sweat:1,turn:-.5}}),[.6,0,2.6],{res:1,fps:30,show:t=>t>A(10,2,0)-1});
 const jobs=[['COUNT GRAIN',.6],['WRITE LETTERS',3.2],['COURT CASES',5.6],['MEASURE LAND',8]];jobs.forEach(([j,d],i)=>textCard(S,j,[-4.2+i*1.3,1.6+(i%2)*.35,3.4],sc+d,['#b8402e','#2b4f9a','#2f7a3a','#1b1430'][i],800,120,null,A(10,1,0),.9));
 [['FISHERMAN','FEARS CROCODILES',2.5],['BUILDER','BROKEN BACK',6.5],['SCRIBE','IS THE BOSS',10.5]].forEach(([a,b,d],i)=>textCard(S,a,[-2.4+i*2.1,2.1+(i==2?.35:0),2.8],A(10,1,0)+d,i==2?'#2f7a3a':'#b8402e',800,120,b,A(10,2,0),1.1));
}
