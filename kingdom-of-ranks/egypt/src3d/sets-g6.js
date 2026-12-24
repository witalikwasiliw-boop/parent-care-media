import * as E from './egkit.js';const {T,mkSet,mat,box,cyl,skyCanvas,toTex,paint,ss,clamp,INK,eg,H,CROSS,DOWN,HIPS,POINT,FIST,PULL,HOLD,UP2,textCard,palm,cliffs,desertGround,column,glyphTex,hook,papyrus,human,jar,sack}=E;
import {tl} from './egmain.js';export const G0=407.168;const A=tl(G0);
export const sets={};
E.cardSet(sets,[['VIZIER','SECOND ONLY TO PHARAOH · runs the whole country','VIZ',A(16),A(16,null,1)],['PHARAOH','THE LIVING GOD · owns everything','PH',A(18),A(18,null,1)]]);
const PRI=(i,o)=>eg(i,{hat:'bald',kilt:null,robe:'#fbf6e8',uni:eg(i).skin,...o});
// embalming tent
{const S=sets.embalm=mkSet({sky:skyCanvas([[0,'#3a2a5a'],[.4,'#7a5a8a'],[.5,'#d8a070'],[1,'#d8a070']],{clouds:3,seed:81}),fog:['#5a3a4a',12,50],hemi:['#a090d0','#5a3a28',.6],sun:['#ffd0a0',.55,[6,10,6]],sz:10});
 S.add(E.ground(E.stones(24,['#b88a5a','#a87a4a','#c89a6a'],{rows:8,n:8,rad:6}),8));
 const cl=mat(toTex(E.cloth(6,'#e8dcc0',{seams:8}),2,1),{side:T.DoubleSide});for(const x of[-5,5])S.add(box(.1,4,10,cl),[x,2,-1]);S.add(box(10,4,.1,cl),[0,2,-6]);const rf=new T.Mesh(new T.ConeGeometry(7.2,2.4,4,1,true),cl);rf.rotation.y=Math.PI/4;S.add(rf,[0,5.2,-1]);
 const lm=[[-3,2.4,-4],[3,2.4,-4]];lm.forEach(p=>{const l=new T.PointLight('#ffb060',1.4*Math.PI,10,1.2);l.position.set(...p);S.scene.add(l);S.glow(p,1.4,'rgba(255,170,80,.8)')});
 // stone table + mummy
 S.add(box(2.6,.85,1,mat('#9a7a5a')),[0,.42,-1.2]);const mm=new T.Mesh(new T.CapsuleGeometry(.28,1.6,6,12),mat(toTex(E.cloth(9,'#efe4c4',{seams:14}),1,3)));mm.rotation.z=Math.PI/2;S.add(mm,[0,1.12,-1.2]);
 const wr=A(15,3,0);S.tick=[t=>{const k=ss(wr,wr+2.5,t);mm.visible=t>wr;mm.scale.set(1,.6+.4*k,.6+.4*k)}];
 const body=S.card(1100,400,520,(x,t)=>{x.fillStyle='#c48552';x.strokeStyle=INK;x.lineWidth=10;x.beginPath();x.ellipse(150,200,90,100,0,0,7);x.fill();x.stroke();x.beginPath();x.roundRect(230,130,760,150,60);x.fill();x.stroke();x.lineWidth=7;x.beginPath();x.arc(130,190,16,.3,2.8);x.stroke()},{p:[0,.88,-1.2],face:0,fps:2,shadow:false,foot:0,show:t=>t<wr+1.5});body.m.rotation.x=-Math.PI/2+.25;
 // canopic jars
 const cj=['#2a7a8a','#8a5a32','#c8833a','#5a6a3a'].map((c,i)=>{const j=jar(S,[1.8+i*.42,0,.6],1.1,c);return j});S.tick.push(t=>cj.forEach((j,i)=>{const k=ss(A(15,1,0)+7+i*.3,A(15,1,0)+7.3+i*.3,t);j.scale.setScalar(Math.max(.001,k))}));
 // salt pile
 const salt=new T.Mesh(new T.ConeGeometry(.9,.7,16),mat('#f4f2ea'));S.add(salt,[-2.6,.35,.2]);
 H(S,t=>{const hk=t>A(15,1,0)&&t<A(15,1,0)+5;return PRI(1,{hat:'bald',arms:hk?[{s:-1,x:-150,y:850},{s:1,x:200,y:560,e:[260,700],item:hook}]:CROSS,f:{eye:'squint',mouth:'flat',brow:-.4,turn:.4}})},[-1.2,0,-.3],{res:1,fps:30});
 // jackal-mask embalmer (Anubis priest)
 S.card(800,1200,600,(x,t)=>{human(x,eg(5,{hat:'bald',arms:t>wr?[{s:-1,x:-80,y:700,e:[-200,720]},{s:1,x:80,y:700+Math.sin(t*5)*30,e:[200,720]}]:CROSS,f:{eye:'closed',mouth:'flat'}}),t);x.save();x.translate(400,330);x.fillStyle='#1d1626';x.strokeStyle=INK;x.lineWidth=10;x.beginPath();x.moveTo(-150,120);x.quadraticCurveTo(-170,-120,-90,-170);x.lineTo(-120,-330);x.lineTo(-20,-200);x.lineTo(40,-200);x.lineTo(120,-330);x.lineTo(110,-170);x.quadraticCurveTo(180,-110,260,40);x.lineTo(150,100);x.quadraticCurveTo(0,170,-150,120);x.fill();x.stroke();x.fillStyle='#f0c64a';x.beginPath();x.ellipse(60,-60,28,14,0,0,7);x.fill();x.strokeStyle='#f0c64a';x.lineWidth=8;x.beginPath();x.moveTo(-140,90);x.quadraticCurveTo(0,140,140,90);x.stroke();x.restore()},{p:[1.3,0,-.4],res:1,fps:30});
 H(S,t=>{const y=t>A(15,2,0)-.3;return eg(4,{hat:'bald',arms:y?[{s:-1,x:-120,y:420,e:[-220,560]},{s:1,x:120,y:420,e:[220,560]}]:CROSS,f:{eye:'wide',mouth:t>A(15,2,0)&&t<A(15,2,1)?'talk':'frown',brow:.8,sweat:1,turn:-.3}})},[2.6,0,1.6],{res:1,fps:30,show:t=>t>A(15,1,1)-1});
 textCard(S,'70 DAYS',[-.5,1.9,1.0],A(15,0,0)+7,'#b8402e',900,170,'TO MAKE A MUMMY',A(15,1,0),1.5);
 textCard(S,'THE HEART STAYS IN',[0,2.4,.8],A(15,1,1)-4,'#b8402e',1100,110,null,A(15,2,0),1.3);
 textCard(S,'HUNDREDS OF METERS OF LINEN',[0,2.5,.6],wr+3,'#2b4f9a',1300,90,null,1e9,1.4);
}
// palace hall (vizier)
{const S=sets.palace=mkSet({sky:skyCanvas([[0,'#1c66d0'],[.3,'#58a8f0'],[.5,'#fff0d0'],[1,'#ffe8c0']],{clouds:6,seed:88}),fog:['#ffe8c8',20,80],hemi:['#d0d8ff','#c08860',.74],sun:['#fff0cc',.75,[8,12,10]],sz:14});
 S.add(E.ground(E.stones(33,['#e8d8b8','#dcc8a4','#f0e2c4'],{rows:8,n:8,rad:4}),8));
 S.add(box(26,7,1,mat(toTex(glyphTex(111,'#e8c890'),4,1))),[0,3.5,-8]);[-7,-3.5,3.5,7].forEach(x=>column(S,[x,0,-5],5.6,.5,mat(toTex(glyphTex(120+x,'#ecca8e',512,1024,{cols:3,pal:['#2f7a5a','#2b4f9a','#b8402e']}),2,1)),mat('#2f7a5a')));
 const thr=new T.Group();thr.add(Object.assign(box(1.6,.5,1.2,mat('#f0c64a'))));const bk=box(1.6,1.8,.2,mat('#f0c64a'));bk.position.set(0,1,-.5);thr.add(bk);thr.position.set(0,.6,-6);S.scene.add(thr);S.add(box(4,.6,3,mat('#d8b880')),[0,.3,-6]);
 E.table(S,[0,0,-1.4],2.6,1,.75);const pap=[];for(let i=0;i<6;i++){const p=new T.Mesh(new T.CylinderGeometry(.07,.07,.7,10),mat('#f2e2b0'));p.rotation.z=Math.PI/2;S.add(p,[-1+i*.38,.86+(i%3)*.12,-1.4]);pap.push(p)}
 S.tick=[t=>pap.forEach((p,i)=>{const k=ss(A(17,1,0)+i*1.5,A(17,1,0)+i*1.5+.3,t);p.visible=k>.01||t<A(17,1,0)})];
 H(S,t=>{const s=t>A(17,1,0)&&t<A(17,1,1);return eg(4,{hat:'wig',collar:'#f0c64a',kilt:null,robe:'#fbf6e8',uni:eg(4).skin,arms:s?[{s:-1,x:-150,y:850},{s:1,x:150,y:560,e:[250,700],item:papyrus()}]:CROSS,f:{eye:s?'side':'open',lx:2,mouth:s?'talk':'flat',brow:s?-.6:.2,sweat:s&&t>A(17,1,1)-4,turn:.3}})},[-.2,0,-.4],{res:1,fps:30});
 [[-2.4,-1.2],[2.3,-1.0]].forEach(([x,z],i)=>H(S,t=>eg(i+1,{hat:'wig',arms:HOLD(papyrus()),f:{eye:'side',lx:x<0?2:-2,mouth:'flat',turn:x<0?.4:-.4}}),[x,0,z],{res:.8}));
 const jobs=[['GOVERNMENT',3],['COURTS',5],['TAXES',7],['BUILDING',9]];jobs.forEach(([j,d],i)=>textCard(S,j,[-1.3+i*1.1,1.9+(i%2)*.3,1.4],A(17,0,0)+d,['#b8402e','#2b4f9a','#2f7a3a','#1b1430'][i],800,120,null,A(17,1,0),.8));
 textCard(S,'"JUDGE THE POOR',[0,2.6,-2],A(17,2,0)+5,'#1b1430',1300,100,'THE SAME AS THE RICH"',1e9,1.5);
}
