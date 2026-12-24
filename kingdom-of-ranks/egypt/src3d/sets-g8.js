import * as E from './egkit.js';const {T,mkSet,mat,box,cyl,skyCanvas,toTex,paint,ss,clamp,INK,eg,H,CROSS,DOWN,HIPS,POINT,FIST,PULL,HOLD,UP2,textCard,palm,cliffs,desertGround,column,glyphTex,human,water,reeds,boat}=E;
import {tl} from './egmain.js';import {stepsSet} from './sets-g2.js';export const G0=568.632;const A=tl(G0);
export const sets={};
// Hall of judgement (Duat)
{const S=sets.duat=mkSet({sky:skyCanvas([[0,'#0a0820'],[.5,'#2a1a5a'],[1,'#3a2a6a']],{stars:1,seed:9}),fog:['#2a1a4a',10,45],hemi:['#8f86ff','#3a2a5a',.6],sun:['#c8b8ff',.5,[-5,12,8]],sz:12});S.clear='#0a0820';
 S.add(E.ground(E.stones(55,['#4a3a7a','#3e2e6a','#55458a'],{rows:8,n:8,rad:6}),8));
 [-6,-3,3,6].forEach(x=>column(S,[x,0,-4],6,.55,mat(toTex(glyphTex(150+x,'#7a6aa8',512,1024,{cols:3,pal:['#f0c64a','#e8e0ff']}),2,1)),mat('#f0c64a')));
 S.add(box(26,8,1,mat(toTex(glyphTex(160,'#5a4a8a',1024,1024,{pal:['#f0c64a','#e8e0ff','#8fd8ff']}),4,1))),[0,4,-7]);
 const g=mat('#f0c64a');S.add(cyl(.12,.16,3,g,12),[0,1.5,-1.6]);S.add(cyl(.4,.5,.2,g,16),[0,.1,-1.6]);const beam=new T.Group();beam.position.set(0,3,-1.6);S.scene.add(beam);const bm=box(3,.1,.12,g);beam.add(bm);
 const pans=[-1.4,1.4].map(x=>{const p=new T.Group();p.position.set(x,0,0);beam.add(p);const ch=box(.02,1.1,.02,g);ch.position.y=-.55;p.add(ch);const pn=cyl(.45,.35,.08,g,16);pn.position.y=-1.1;p.add(pn);return p});
 const heart=S.card(300,300,400,(x,t)=>{x.fillStyle='#d8283c';x.strokeStyle=INK;x.lineWidth=12;x.beginPath();x.moveTo(150,260);x.bezierCurveTo(-40,120,40,10,150,90);x.bezierCurveTo(260,10,340,120,150,260);x.fill();x.stroke()},{p:[0,0,0],face:1,fps:2,shadow:false,foot:0});
 const feather=S.card(200,500,400,(x,t)=>{x.fillStyle='#f4f2ea';x.strokeStyle=INK;x.lineWidth=10;x.beginPath();x.moveTo(100,480);x.quadraticCurveTo(10,250,100,20);x.quadraticCurveTo(190,250,100,480);x.fill();x.stroke();x.beginPath();x.moveTo(100,480);x.lineTo(100,40);x.stroke()},{p:[0,0,0],face:1,fps:2,shadow:false,foot:0});
 const j0=A(21,1,0);S.tick=[t=>{const a=t<j0+3?0:t<A(21,2,0)?Math.sin((t-j0)*1.6)*.25*clamp((t-j0-3)/2):-.18;beam.rotation.z=a;pans.forEach(p=>p.rotation.z=-a);const v=new T.Vector3();pans[0].localToWorld(v.set(0,-1.05,0));heart.g.position.copy(v);pans[1].localToWorld(v.set(0,-1.05,0));feather.g.position.copy(v)}];
 heart.o.show=t=>t>j0+1.5;feather.o.show=t=>t>j0+1.5;
 // Anubis at the scale
 S.card(800,1200,600,(x,t)=>{human(x,eg(5,{hat:'bald',collar:'#f0c64a',arms:[{s:-1,x:-150,y:850},{s:1,x:200,y:520,e:[260,680]}],f:{eye:'closed',mouth:'flat'}}),t);x.save();x.translate(400,330);x.fillStyle='#1d1626';x.strokeStyle=INK;x.lineWidth=10;x.beginPath();x.moveTo(-150,120);x.quadraticCurveTo(-170,-120,-90,-170);x.lineTo(-120,-330);x.lineTo(-20,-200);x.lineTo(40,-200);x.lineTo(120,-330);x.lineTo(110,-170);x.quadraticCurveTo(180,-110,260,40);x.lineTo(150,100);x.quadraticCurveTo(0,170,-150,120);x.fill();x.stroke();x.fillStyle='#f0c64a';x.beginPath();x.ellipse(60,-60,28,14,0,0,7);x.fill();x.restore()},{p:[-2.2,0,-1.4],res:1,fps:15});
 // Ammit
 S.card(1200,900,520,(x,t)=>{const k=ss(j0+6,j0+6.4,t),cl=Math.abs(Math.sin(t*5))*40;x.translate(600,500);x.scale(k,k);x.translate(-600,-500);x.lineJoin='round';x.strokeStyle=INK;x.lineWidth=12;x.fillStyle='#d8a040';x.beginPath();x.ellipse(650,560,320,170,0,0,7);x.fill();x.stroke();for(const lx of[420,560,760,880]){x.fillStyle='#c89030';x.fillRect(lx-30,640,60,220);x.strokeRect(lx-30,640,60,220)}
  x.fillStyle='#4a8a3a';x.beginPath();x.moveTo(380,440);x.lineTo(60,420-cl);x.lineTo(70,470-cl*.5);x.lineTo(340,520);x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(380,520);x.lineTo(70,560+cl);x.lineTo(80,520);x.lineTo(340,500);x.closePath();x.fill();x.stroke();x.fillStyle='#fff';for(let i=0;i<7;i++){x.beginPath();x.moveTo(100+i*38,470-cl*.5);x.lineTo(115+i*38,500);x.lineTo(130+i*38,468-cl*.5);x.fill()}
  x.fillStyle='#f0c64a';x.beginPath();x.arc(330,420,30,0,7);x.fill();x.stroke();x.fillStyle=INK;x.beginPath();x.arc(325,420,12,0,7);x.fill();x.fillStyle='#8a4a28';x.beginPath();x.ellipse(440,420,90,140,0,0,7);x.fill();x.stroke()},{p:[2.6,0,-.6],fps:30,show:t=>t>j0+6&&t<A(21,2,0)});
 H(S,t=>eg(4,{hat:'bald',arms:t>j0+6?UP2(t):CROSS,f:{eye:t>j0+6?'wide':'open',lx:2,ly:-1,mouth:t>j0+6?'open':'frown',brow:t>j0+6?.8:-.3,sweat:t>j0+5,turn:.3}}),[-.2,0,1.4],{res:1,fps:30,tint:'#d8d0ff'});
 textCard(S,'THE FEATHER OF TRUTH',[1.6,2.6,-.4],j0+2.4,'#2b4f9a',1200,100,null,j0+6,1.3);
 textCard(S,'AMMIT',[2.6,2.9,0],j0+6.6,'#d8283c',800,170,'"THE DEVOURER"',A(21,2,0),1.3);
}
// Field of Reeds paradise
{const S=sets.reeds=mkSet({sky:skyCanvas([[0,'#1c66d0'],[.3,'#6ab8f8'],[.5,'#f0fff0'],[1,'#f0fff0']],{clouds:9,seed:111}),fog:['#e8fff0',30,130],hemi:['#d8f0ff','#8aa858',.8],sun:['#fff8d8',.8,[-8,14,10]],sz:16});
 S.add(E.ground(E.dirt(61,'#7fb84a','#5f9a3e','#9fd05a',{peb:10}),22));water(S,.02,[140,8],[0,0,-9],'#5aa8d8');reeds(S,[[-10,-4.6,1.4],[-6,-4.4,1.2],[-2,-4.8,1.3],[3,-4.5,1.4],[7,-4.6,1.2],[11,-4.4,1.3]]);
 [[-12,-2],[-8,-6],[-4,-7],[5,-6.5],[9,-3],[13,-6]].forEach(([x,z],i)=>palm(S,[x,0,z],1+i*.05));boat(S,[3,0,-9],.1,1.1);
 const fld=toTex(paint(512,512,(x,w,h)=>{x.fillStyle='#c8b040';x.fillRect(0,0,w,h);for(let i=0;i<16;i++){x.fillStyle=i%2?'#e8cc50':'#d8bc44';x.fillRect(0,i*32,w,22)}}),4,4);const fm=new T.Mesh(new T.PlaneGeometry(14,6),new T.MeshLambertMaterial({map:fld}));fm.rotation.x=-Math.PI/2;S.add(fm,[5,.03,1]);
 H(S,t=>{const y=t>A(21,3,0);return eg(4,{hat:'bald',arms:y?UP2(t):[{s:-1,x:-150,y:850},{s:1,x:150,y:850}],f:{eye:'happy',mouth:y&&t<A(21,3,1)?'talk':'grin',up:.6,brow:.4}})},[0,0,2],{res:1,fps:30});
 [[-2.4,1],[2.6,.6]].forEach(([x,z],i)=>H(S,t=>eg(i+6,{arms:[{s:-1,x:-150,y:850},{s:1,x:150,y:520,e:[260,640],item:E.cup}],f:{eye:'happy',mouth:'smile',turn:x<0?.4:-.4}}),[x,0,z],{res:.8}));
 textCard(S,'THE FIELD OF REEDS',[-.6,2.5,2.6],A(21,2,0)+1,'#2f7a3a',1100,110,'A PERFECT EGYPT',A(21,3,0),1.5);
 textCard(S,'NO TAX COLLECTORS',[1.2,2.4,2.6],A(21,3,0)+1,'#2b4f9a',1100,110,null,1e9,1.2);
}
stepsSet(sets,A,t=>eg(4,{hat:'bald',arms:t>A(22,1,0)?[{s:-1,x:-150,y:850},{s:1,x:330,y:470,e:[240,520]}]:CROSS,f:{eye:t>A(22,1,0)?'happy':'open',ly:-1,mouth:t>A(22,1,0)?'grin':'smile',brow:.3,up:.6}}),t=>eg(2,{hat:'nemes',collar:'#f0c64a',kilt:'#fbf6e8',arms:CROSS,f:{eye:'squint',mouth:'smirk',brow:.3}}));
textCard(sets.steps,'WHERE WOULD YOU END UP?',[1.2,2.25,9.0],A(22,0,0)+5,'#b8402e',1300,100,'TELL ME IN THE COMMENTS',1e9,1.3);
