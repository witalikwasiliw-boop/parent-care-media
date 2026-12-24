import * as E from './egkit.js';const {T,mkSet,mat,box,cyl,skyCanvas,toTex,paint,ss,clamp,INK,eg,H,CROSS,DOWN,HIPS,POINT,FIST,PULL,HOLD,UP2,textCard,palm,cliffs,desertGround,column,glyphTex,crook,human,jar,sack}=E;
import {tl} from './egmain.js';export const G0=488.8;const A=tl(G0);
export const sets={};
const PH=(o={})=>eg(2,{hat:'nemes',collar:'#f0c64a',kilt:'#fbf6e8',...o});
const statue=(x,t,o={})=>human(x,{skin:o.c||'#d9b07a',lid:o.c||'#d9b07a',uni:o.c||'#d9b07a',bare:1,kilt:o.c2||'#cfa46c',pants:o.c||'#d9b07a',boots:o.c2||'#cfa46c',hat:'nemes',blush:0,arms:CROSS,f:{eye:'open',mouth:'smirk'}},t);
// Abu-Simbel style temple front with colossi
{const S=sets.colossi=mkSet({sky:skyCanvas([[0,'#1c66d0'],[.3,'#4aa6f0'],[.5,'#ffe9c2'],[1,'#ffe0b0']],{clouds:4,seed:97}),fog:['#ffe0b8',30,130],hemi:['#cfd8ff','#d8946a',.72],sun:['#fff0cc',.75,[-8,12,10]],sz:18});
 desertGround(S,57);S.add(box(30,16,4,mat(toTex(glyphTex(131,'#d9a870'),3,2))),[0,8,-14]);S.add(box(2.6,4.4,.3,mat('#2a1830')),[0,2.2,-11.9]);
 [-10,-5,5,10].forEach((x,i)=>S.card(800,1200,90,(c,t)=>statue(c,0),{p:[x,0,-11.4],face:0,fps:1,still:1,foot:30}));
 const sun=S.glow([0,12,-10],9,'rgba(255,220,120,.9)',.9);S.card(600,600,200,(x,t)=>{x.fillStyle='#f0c64a';x.strokeStyle=INK;x.lineWidth=14;x.beginPath();x.arc(300,300,200,0,7);x.fill();x.stroke();for(let i=0;i<12;i++){const a=i/12*6.28+t*.3;x.lineWidth=18;x.beginPath();x.moveTo(300+Math.cos(a)*230,300+Math.sin(a)*230);x.lineTo(300+Math.cos(a)*290,300+Math.sin(a)*290);x.stroke()}},{p:[0,10.5,-11.6],face:1,fps:15,shadow:false,foot:0});
 [[-14,2],[14,3]].forEach(([x,z])=>palm(S,[x,0,z]));
 H(S,t=>{const s=t>A(19,2,0)&&t<A(19,2,1);return PH({arms:s?POINT:[{s:-1,x:-150,y:850},{s:1,x:150,y:620,e:[250,720],item:crook}],f:{eye:'squint',mouth:s?'talk':'smirk',brow:.3,turn:s?.5:0}})},[0,0,2],{res:1,fps:30});
 [[-2.6,3.4],[-1.6,4.4],[1.6,4.2],[2.7,3.5],[-3.6,4.8],[3.8,4.9]].forEach(([x,z],i)=>H(S,t=>eg(i+1,{arms:[{s:-1,x:-190,y:300,e:[-260,520]},{s:1,x:190,y:300,e:[260,520]}],tilt:Math.sin(t*1.5+i)*.06,f:{eye:'closed',mouth:'smile',turn:x<0?.4:-.4}}),[x,0,z],{res:.7}));
 // statue under construction (L2) + builders
 const sc=S.card(800,1200,260,(c,t)=>statue(c,0,{c:'#e0bc88'}),{p:[6,0,-2],face:0,fps:1,still:1});S.add(box(3.8,.5,3,mat('#c89a62')),[6,.25,-2]);for(let i=0;i<4;i++)S.add(cyl(.05,.05,5,mat('#8a5a32'),6),[4.2+i*1.2,2.5,-.4]);S.add(box(4.2,.08,.5,mat('#8a5a32')),[6,2.6,-.4]);
 [[4.6,.4],[7.4,.6]].forEach(([x,z],i)=>H(S,t=>eg(i+4,{arms:[{s:-1,x:-150,y:850},{s:1,x:200,y:300+Math.sin(t*8)*40,e:[260,500]}],f:{eye:'squint',mouth:'frown',sweat:1,turn:x<6?.4:-.4}}),[x,0,z],{res:.7}));
 textCard(S,'SON OF RA',[-1.6,3.0,2.4],A(19,0,0)+7,'#b8402e',800,150,'A GOD IN HUMAN FORM',A(19,1,0),1.3);
 textCard(S,'66 YEARS',[-7,6.5,-8.5],A(19,1,0)+1,'#2b4f9a',800,160,'ON THE THRONE',A(19,1,0)+6,3.2);
 textCard(S,'100+ CHILDREN',[5,6.5,-8.5],A(19,1,0)+6.2,'#b8402e',900,130,null,A(19,2,0),3.2);
 textCard(S,'MA\'AT',[0,3.2,2.6],A(19,3,0)+1,'#2f7a3a',800,180,'BALANCE AND ORDER',A(19,3,0)+6,1.5);
 textCard(S,'NILE FAILS = PHARAOH FAILED',[0,3.0,2.6],A(19,3,0)+6.2,'#b8402e',1300,90,null,1e9,1.6);
}
// Tutankhamun: boy on throne + tomb
{const S=sets.tomb=mkSet({sky:skyCanvas([[0,'#140a10'],[1,'#2a1418']],{seed:2}),fog:['#2a1810',8,34],hemi:['#a088c8','#4a2a18',.45],sun:['#ffc890',.4,[5,10,6]],sz:10});S.clear='#140a10';
 S.add(E.ground(E.stones(44,['#9a7a52','#8a6a44','#a88a5a'],{rows:8,n:8,rad:6}),8));S.add(box(14,6,.6,mat(toTex(glyphTex(141,'#c8a060',1024,1024,{pal:['#2f7a5a','#b8402e','#1b1430']}),3,1))),[0,3,-5]);for(const x of[-6,6])S.add(box(.6,6,12,mat(toTex(glyphTex(142+x,'#c8a060'),2,1))),[x,3,0]);
 const tl0=[[-3,1.6,1],[3,1.6,1.4]];tl0.forEach(p=>{const l=new T.PointLight('#ffa050',1.7*Math.PI,10,1.2);l.position.set(...p);S.scene.add(l);S.glow(p,1.6,'rgba(255,160,70,.85)');S.add(cyl(.05,.06,1.6,mat('#6a3a24'),6),[p[0],.8,p[2]])});
 const gold=mat('#f0c64a'),gold2=mat('#d8a830');
 // treasures
 [[-4.2,-3.4,1.1,.9,.8],[-3,-3.6,.8,.7,.7],[3.6,-3.4,1.2,1,.9],[4.6,-2,.8,1.2,.6],[-4.6,-1.4,.7,.6,.7]].forEach(([x,z,w,h,d],i)=>S.add(box(w,h,d,i%2?gold:gold2),[x,h/2,z]));
 for(let i=0;i<6;i++)jar(S,[-4.8+i*.5,0,-.4+(i%2)*.3],.9,i%2?'#e8c060':'#c0703e');const wh=new T.Mesh(new T.TorusGeometry(.6,.06,6,20),gold2);S.add(wh,[4.8,.62,-.6],[0,Math.PI/2.4,0]);
 // gold coffin
 const cf=new T.Mesh(new T.CapsuleGeometry(.42,1.7,6,12),gold);cf.rotation.z=Math.PI/2;cf.scale.set(1,1,.7);S.add(cf,[0,.95,-2.6]);S.add(box(2.8,.5,1.1,mat('#6a3a24')),[0,.25,-2.6]);
 const mask=S.card(900,1100,560,(x,t)=>{x.translate(450,560);x.lineJoin='round';x.strokeStyle=INK;x.lineWidth=14;x.fillStyle='#f0c64a';x.beginPath();x.moveTo(-330,420);x.lineTo(-360,-80);x.quadraticCurveTo(-330,-420,0,-440);x.quadraticCurveTo(330,-420,360,-80);x.lineTo(330,420);x.closePath();x.fill();x.stroke();x.save();x.clip();x.strokeStyle='#2b4f9a';x.lineWidth=26;for(let y=-380;y<420;y+=60){x.beginPath();x.moveTo(-400,y);x.lineTo(400,y);x.stroke()}x.restore();x.beginPath();x.moveTo(-330,420);x.lineTo(-360,-80);x.quadraticCurveTo(-330,-420,0,-440);x.quadraticCurveTo(330,-420,360,-80);x.lineTo(330,420);x.closePath();x.strokeStyle=INK;x.lineWidth=14;x.stroke();
  x.fillStyle='#e8b830';x.beginPath();x.ellipse(0,-20,200,250,0,0,7);x.fill();x.stroke();for(const s of[-1,1]){x.fillStyle='#fff';x.beginPath();x.ellipse(s*80,-60,48,26,0,0,7);x.fill();x.stroke();x.fillStyle=INK;x.beginPath();x.arc(s*80,-60,18,0,7);x.fill();x.strokeStyle='#1b1430';x.lineWidth=12;x.beginPath();x.moveTo(s*30,-60);x.lineTo(s*160,-50);x.stroke()}x.strokeStyle=INK;x.lineWidth=10;x.beginPath();x.moveTo(-50,110);x.quadraticCurveTo(0,130,50,110);x.stroke();x.fillStyle='#2b4f9a';x.beginPath();x.roundRect(-40,230,80,180,20);x.fill();x.stroke();x.fillStyle='#e8b830';x.beginPath();x.moveTo(-22,-240);x.quadraticCurveTo(0,-330,22,-240);x.closePath();x.fill();x.stroke()},{p:[0,.9,-1.2],face:1,fps:4,shadow:false,foot:0,show:t=>t>A(20,1,0)+8&&t<A(20,2,0)});
 S.glow([0,1.8,-1.4],5,'rgba(255,210,110,.5)',.7);
 // boy king on throne (L0)
 const thr=new T.Group();thr.add(box(1.2,.5,1,gold));const bk=box(1.2,1.4,.15,gold2);bk.position.set(0,.8,-.45);thr.add(bk);thr.position.set(0,.25,.8);S.scene.add(thr);
 S.card(800,1200,860,(x,t)=>human(x,eg(4,{hat:'nemes',collar:'#f0c64a',kilt:'#fbf6e8',arms:[{s:-1,x:-150,y:850},{s:1,x:150,y:620,e:[250,720],item:crook}],f:{eye:'side',lx:2,mouth:'frown',brow:.4,up:.4}}),t),{p:[0,.5,.95],fps:30,res:1,show:t=>t<A(20,1,0)});
 S.tick=[t=>{thr.visible=t<A(20,1,0)}];
 // old guide (OLD) with lamp
 H(S,t=>eg(0,{hat:'bald',hair:'#e8e4dc',stache:'#e8e4dc',kilt:null,robe:'#e8dcc0',uni:eg(0).skin,arms:t>A(20,2,0)&&t<A(20,2,1)?POINT:CROSS,f:{eye:t>A(20,3,0)?'happy':'squint',mouth:t>A(20,2,0)&&t<A(20,2,1)?'talk':'smirk',brow:.3,turn:.4}}),[-1.6,0,.8],{res:1,fps:30,show:t=>t>A(20,2,0)-.4});
 textCard(S,'KING AT ~9',[-1.6,2.2,2],A(20,0,0)+2.5,'#2b4f9a',800,150,'DIED AT ~19',A(20,1,0),1.2);
 textCard(S,'FOUND IN 1922',[0,2.0,.4],A(20,1,0)+1,'#b8402e',1000,130,'5,000+ OBJECTS',A(20,1,0)+8,1.6);
 textCard(S,'THE CURSE?',[0,2.4,.6],A(20,3,0)+.5,'#1b1430',900,150,'MOSTLY A MYTH',1e9,1.4);
}
