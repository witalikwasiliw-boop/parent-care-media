import * as E from './egkit.js';const {T,mkSet,mat,box,cyl,skyCanvas,toTex,paint,ss,clamp,INK,eg,H,CROSS,DOWN,HIPS,POINT,FIST,PULL,HOLD,UP2,textCard,palm,cliffs,desertGround,column,glyphTex,bow,human,jar,sack}=E;
import {tl} from './egmain.js';export const G0=316.378;const A=tl(G0);
export const sets={};
E.cardSet(sets,[['SOLDIER','THE ARMY · a fast way up','SOLD',A(11),A(11,null,1)],['PRIEST','SERVANT OF THE GODS · rich temple life','PRIEST',A(13),A(13,null,1)]]);
const SOLD=(i,o)=>eg(i,{hat:'wig',wigc:'#2b4f9a',band:'#f0c64a',kilt:'#f4ecd6',collar:'#b8402e',...o});
// battlefield
{const S=sets.kadesh=mkSet({sky:skyCanvas([[0,'#3a4fb8'],[.28,'#8a7ad0'],[.42,'#ffb07a'],[.5,'#ffcf8a'],[1,'#ffcf8a']],{clouds:4,cc:'#ffe6c8',seed:72}),fog:['#f0c090',22,110],hemi:['#c8b8ff','#d8946a',.7],sun:['#ffd8a0',.75,[11,9,7]],sz:16});
 desertGround(S,47,['#e8c08a','#c8955c','#f8d8a0']);cliffs(S,'#c98a5a');
 const b0=A(12,1,0);const C=[];
 // hero chariot (YOU drives)
 const hc=E.chariot(S,[0,0,1],0);const hh=E.horseCard(S,[2.4,0,1.1],{plume:'#d8283c',gal:4});
 const hx=t=>t<b0?(t-A(12))*.6-3:(t-b0)*4-3;
 H(S,t=>SOLD(4,{hat:'bald',arms:t>b0?[{s:-1,x:-200,y:300,e:[-260,520],item:bow},{s:1,x:180,y:560,e:[260,640]}]:[{s:-1,x:-150,y:850},{s:1,x:330,y:560,e:[240,620]}],f:{eye:t>b0?'squint':'happy',mouth:t>b0?'frown':'grin',brow:t>b0?-.8:.3,turn:.5}}),[0,.62,1],{res:1,fps:30,move:t=>[hx(t),.6,1]});
 S.tick=[t=>{const x=hx(t);hc.position.x=x;hh.g.position.x=x+2.2;hc.userData.W.forEach(w=>w.rotation.z=-x*2)}];
 // enemy + friendly chariots in battle
 for(let i=0;i<6;i++){const en=i%2,z=-3-i*1.6,sp=en?-5:5,c=E.chariot(S,[0,0,z],en?Math.PI:0,{col:en?'#8a7a9a':'#c8903e'}),h=E.horseCard(S,[0,0,z],{col:en?'#5a4a3a':'#f2ece0',col2:en?'#4a3a2a':'#d8cfc0',mane:'#2a1a12',gal:10});
  const X=t=>{const k=t-b0,q=((k*2.6+i*5.5)%30+30)%30-15;return en?-q:q};const dr=H(S,t=>en?eg(i,{hat:'helmet',kilt:'#c8b8d8',arms:CROSS,f:{eye:'squint',mouth:'frown',brow:-.9,turn:-.5}}):SOLD(i+1,{arms:[{s:-1,x:-200,y:300,e:[-260,520],item:bow},{s:1,x:180,y:560,e:[260,640]}],f:{eye:'squint',mouth:'open',brow:-.8,turn:.5}}),[0,.6,z],{res:.6,move:t=>[X(t),.6,z]});
  S.tick.push(t=>{const v=t>b0&&t<A(12,3,0);c.visible=h.g.visible=dr.g.visible=v;if(!v)return;const x=X(t);c.position.x=x;h.g.position.x=x+(en?-2.2:2.2);h.g.scale.x=en?-1:1;c.userData.W.forEach(w=>w.rotation.z=-x*2)});C.push(c)}
 const dust=[];for(let i=0;i<14;i++)dust.push(S.glow([0,.6,0],2.2,'rgba(255,225,180,.5)',.3));S.tick.push(t=>dust.forEach((d,i)=>{const v=t>b0&&t<A(12,3,0);d.visible=v;d.position.set(((t*3+i*3.3)%24)-12,.4+Math.sin(i)*.3,-2-i%6*1.6);d.scale.setScalar(1.6+((t+i)%1.5))}));
 // commander (L2)
 H(S,t=>SOLD(1,{hat:'wig',arms:t>A(12,2,0)&&t<A(12,2,1)?POINT:CROSS,f:{eye:'wide',mouth:t>A(12,2,0)&&t<A(12,2,1)?'talk':'frown',brow:-1,turn:.4,sweat:1}}),[-2,0,3],{res:1,fps:30,show:t=>t>A(12,2,0)-.3&&t<A(12,3,0)});
 // propaganda wall (L3)
 const wall=S.card(2200,1100,300,(x,t)=>{x.fillStyle='#e2b878';x.fillRect(0,0,2200,1100);x.strokeStyle=INK;x.lineWidth=14;x.strokeRect(7,7,2186,1086);
  const fig=(cx,by,s,c)=>{x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle=c;x.strokeStyle=INK;x.lineWidth=8/s*2;x.beginPath();x.arc(0,-330,50,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(-40,-280);x.lineTo(40,-280);x.lineTo(60,-80);x.lineTo(-60,-80);x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(-50,-80);x.lineTo(-70,0);x.moveTo(50,-80);x.lineTo(70,0);x.lineWidth=24;x.stroke();x.restore()};
  fig(700,1000,2.6,'#c48552');x.fillStyle='#2b4f9a';x.fillRect(560,80,280,90);for(let i=0;i<9;i++)fig(1200+i*95,1000-(i%3)*40,.8,'#8a7a9a');x.fillStyle='#b8402e';x.font='900 110px Inter';x.textAlign='center';x.fillText('GLORIOUS VICTORY!',1500,200)},{p:[0,0,-14],shadow:false,face:0,fps:2,foot:0,show:t=>t>A(12,3,0)+1.5});
 textCard(S,'1274 BC',[-1.2,2.6,2.6],b0+.5,'#b8402e',900,170,'BATTLE OF KADESH',b0+7,1.6);
 textCard(S,'RAMESSES II vs HITTITES',[0,2.8,0],b0+7.2,'#2b4f9a',1200,110,null,A(12,2,0),2.2);
 textCard(S,'IT WAS A DRAW',[-1,2.5,2],A(12,3,0)+.4,'#1b1430',1000,120,null,A(12,3,0)+3.8,1.5);
 textCard(S,'ANCIENT PROPAGANDA',[0,3.9,-12],A(12,3,0)+6,'#b8402e',1200,120,null,1e9,2.5);
}
// temple shrine interior
{const S=sets.shrine=mkSet({sky:skyCanvas([[0,'#120a18'],[1,'#241428']],{stars:0,seed:3}),fog:['#2a1830',10,40],hemi:['#a088d8','#4a2a20',.5],sun:['#ffc890',.45,[6,12,8]],sz:12});S.clear='#120a18';
 S.add(E.ground(E.stones(14,['#a87a4a','#9a6c40','#b8885a'],{rows:8,n:8,rad:6}),8));
 S.add(box(26,8,1,mat(toTex(glyphTex(91,'#b88a52'),4,1))),[0,4,-7]);for(const x of[-9,9])S.add(box(1,8,18,mat(toTex(glyphTex(92+x,'#b88a52'),2,1))),[x,4,0]);
 [-6,-3,3,6].forEach(x=>{column(S,[x,0,-3],6,.55,mat(toTex(glyphTex(100+x,'#c89a62',512,1024,{cols:3}),2,1)),mat('#d8aa72'));});
 const fires=[[-4.5,1.6,-1],[4.5,1.6,-1],[-2,1.6,2],[2,1.6,2]];fires.forEach(p=>{const l=new T.PointLight('#ff9a3c',1.6*Math.PI,10,1.2);l.position.set(...p);S.scene.add(l);S.glow(p,1.8,'rgba(255,150,60,.8)');S.add(cyl(.05,.06,1.6,mat('#6a3a24'),6),[p[0],.8,p[2]])});
 // naos with doors
 const nm=mat('#2a1830'),gm=mat('#c8964e');S.add(box(2.4,3.2,.2,nm),[0,1.6,-6.1]);for(const sx of[-1.1,1.1])S.add(box(.2,3.2,1.6,gm),[sx,1.6,-5.4]);S.add(box(2.4,.3,1.6,gm),[0,3.05,-5.4]);S.add(box(2.4,.15,1.6,gm),[0,.08,-5.4]);const dl=box(1,2.8,.08,mat(toTex(glyphTex(5,'#b07a3a',256,512,{cols:2})))),dr=dl.clone();
 const pL=new T.Group(),pR=new T.Group();pL.position.set(-1,1.5,-4.5);pR.position.set(1,1.5,-4.5);dl.position.x=.5;dr.position.x=-.5;pL.add(dl);pR.add(dr);S.scene.add(pL,pR);
 const op=A(14,2,0)+1.5;S.tick=[t=>{const k=ss(op,op+1.4,t);pL.rotation.y=-k*1.9;pR.rotation.y=k*1.9}];
 const godL=S.glow([0,1.6,-4.6],3,'rgba(255,210,120,.9)',0);S.tick.push(t=>godL.material.opacity=ss(op+.6,op+1.6,t)*.9);
 S.card(800,1200,780,(x,t)=>human(x,{skin:'#f0c64a',lid:'#f0c64a',uni:'#f0c64a',bare:1,kilt:'#e8b830',pants:'#f0c64a',boots:'#c8962e',hat:'nemes',collar:'#2b4f9a',blush:0,arms:CROSS,f:{eye:t>op+2.4?'open':'closed',mouth:'flat'}},t),{p:[0,.12,-5.3],face:0,fps:10,shadow:false,show:t=>t>op});
 E.table(S,[0,0,-2.6],2.6,1,.85,'#6a3a24');const food=[];for(let i=0;i<5;i++){const m=(i%2?jar:sack)(S,[-1+i*.5,.89,-2.6],.7,i%2?'#c0703e':undefined);food.push(m)}const brd=[];for(let i=0;i<4;i++){const b=new T.Mesh(new T.SphereGeometry(.15,10,6),mat('#d89a52'));b.scale.set(1,.55,1);S.add(b,[-.9+i*.6,.92,-2.25]);brd.push(b)}
 const all=[...food,...brd];S.tick.push(t=>all.forEach((m,i)=>{const k=ss(A(14,2,0)+6+i*.3,A(14,2,0)+6.3+i*.3,t),e=ss(A(14,4,0)+1+i*.25,A(14,4,0)+1.3+i*.25,t);m.scale.setScalar(Math.max(.001,k*(1-e)))}));
 const PRI=(i,o)=>eg(i,{hat:'bald',kilt:null,robe:'#fbf6e8',uni:eg(i).skin,...o});
 H(S,t=>{const s=t>A(14,3,0)&&t<A(14,3,1),e=t>A(14,4,0);return PRI(1,{collar:'#f0c64a',arms:s?POINT:e?[{s:-1,x:-150,y:850},{s:1,x:60,y:420,e:[220,560]}]:CROSS,f:{eye:e?'happy':'squint',mouth:s?'talk':e?'chew':'flat',brow:.2,turn:.3}})},[-1.4,0,-1],{res:1,fps:30,show:t=>t>A(14,2,0)-.5});
 [[1.4,-.8],[2.4,.2],[-2.6,.4]].forEach(([x,z],i)=>H(S,t=>{const e=t>A(14,4,0);return PRI(i+3,{arms:e?[{s:-1,x:-150,y:850},{s:1,x:60,y:420,e:[220,560]}]:CROSS,f:{eye:e?'happy':'open',mouth:e?'chew':'flat',turn:x<0?.4:-.4}})},[x,0,z],{res:.8}));
 // YOU being shaved (L1)
 const razor=(x,a,b,t)=>{x.save();x.translate(a,b);x.rotate(Math.sin(t*6)*.3);x.fillStyle='#c0c6cc';x.strokeStyle=INK;x.lineWidth=6;x.beginPath();x.moveTo(0,0);x.lineTo(90,-10);x.lineTo(80,20);x.lineTo(0,20);x.closePath();x.fill();x.stroke();x.restore()};
 H(S,t=>PRI(4,{arms:CROSS,f:{eye:t>A(14,1,0)+1?'side':'open',lx:-2,mouth:'frown',brow:-.5,sweat:t>A(14,1,0)}}),[0,0,1.6],{res:1,fps:30,show:t=>t<A(14,2,0)});
 H(S,t=>PRI(2,{arms:[{s:-1,x:-150,y:850},{s:1,x:-120,y:260+Math.sin(t*6)*20,e:[160,420],item:razor}],f:{eye:'squint',mouth:'flat',turn:-.5}}),[1.0,0,1.3],{res:1,fps:30,show:t=>t>A(14,0,0)&&t<A(14,2,0)});
 [['SHAVE','EVERY 2 DAYS',1.5],['WASH','4 TIMES A DAY',5],['WEAR','LINEN ONLY',8.5]].forEach(([a,b,d],i)=>textCard(S,a,[-1.4+i*1.4,1.75,3.2],A(14,1,0)+d,['#b8402e','#2b4f9a','#2f7a3a'][i],700,130,b,A(14,2,0),.7));
 textCard(S,'BREAKFAST FOR A GOD',[0,3.4,-2.8],A(14,2,0)+6,'#b8402e',1200,110,null,A(14,3,0),1.6);
}
