import * as E from './egkit.js';const {T,mkSet,mat,box,cyl,skyCanvas,toTex,paint,ss,clamp,INK,eg,H,CROSS,DOWN,HIPS,POINT,FIST,PULL,HOLD,UP2,textCard,palm,cliffs,desertGround,mudhouse,pyramid,jar,sack,stones,cup,stick}=E;
import {tl} from './egmain.js';export const G0=139.035;const A=tl(G0);
export const sets={};
E.cardSet(sets,[['TOMB BUILDER','SKILLED WORKER · paid in bread and beer','BUILD',A(5),A(5,null,1)]]);
const blkM=()=>mat(toTex(stones(8,['#e9c48c','#e0b87c'],{rows:1,n:1,rad:4})));
function sled(S,p,ry=0){const g=new T.Group();const b=box(1.6,1.1,1.1,blkM());b.position.y=.7;g.add(b);const s=box(2.3,.16,1.2,mat('#9a6a3c'));s.position.y=.08;g.add(s);for(const z of[-.45,.45]){const r=box(2.6,.08,.08,mat('#7a4a30'));r.position.set(0,.02,z);g.add(r)}g.position.set(...p);g.rotation.y=ry;S.scene.add(g);return g}
// Giza building site
{const S=sets.giza=mkSet({sky:skyCanvas([[0,'#1c66d0'],[.3,'#4aa6f0'],[.5,'#ffe9c2'],[1,'#ffe0b0']],{clouds:5,seed:41}),fog:['#ffe0b8',40,160],hemi:['#cfd8ff','#d8946a',.72],sun:['#fff0cc',.72,[-12,14,8]],sz:16});
 desertGround(S,23);const gp=pyramid(S,[2,0,-42],34,'#e6be82',3);pyramid(S,[-34,0,-62],24,'#dcb27a',4);pyramid(S,[34,0,-70],16,'#dcb27a',5);
 cliffs(S,'#d9a070',[[-70,-90,30,10,12,1],[70,-100,40,12,14,2]]);
 // half-built step + ramp
 S.add(box(16,2.4,7,blkM()),[-11,1.2,-14],[0,.2,0]);S.add(box(3,1.2,14,mat('#c89a62')),[-5,.6,-6],[0,.2,-.0]);
 for(let i=0;i<8;i++)S.add(box(1.3,.9,.9,blkM()),[6+i%4*1.5,.45+(i>3?.9:0),-6-(i%2)*1.1]);
 // worker village: bakery oven + bread
 const ov=new T.Mesh(new T.SphereGeometry(.9,16,10,0,6.3,0,1.6),mat('#b87a4a'));ov.castShadow=true;S.add(ov,[9,0,-1.5]);S.glow([9,.5,-.6],1.4,'rgba(255,140,60,.8)',.9);
 E.table(S,[11,0,-.4],1.8,.8,.75);for(let i=0;i<5;i++){const b=new T.Mesh(new T.SphereGeometry(.16,10,6),mat('#d89a52'));b.scale.set(1,.55,1);S.add(b,[10.4+i*.3,.82,-.4])}
 [[-15,4],[15,3],[18,-6]].forEach(([x,z])=>palm(S,[x,0,z]));
 // sled team (moves during L4)
 const st=A(6,4,0);const sx=t=>t<st?-6:-6+(t-st)*.35;const sg=sled(S,[-6,0,1.2],0);S.tick=[t=>{sg.position.x=sx(t)}];
 for(let i=0;i<4;i++)H(S,t=>eg(i+1,{arms:PULL,walk:t>st,tilt:-.12,f:{eye:t>st?'squint':'open',mouth:t>st?'frown':'smile',brow:-.5,sweat:t>st,turn:.5}}),[0,0,0],{res:.75,move:t=>[sx(t)+2.2+i*.85,0,.7+(i%2)*.9]});
 // water pourer
 const pour=(x,a,b,t)=>{x.save();x.translate(a,b);x.rotate(-1.0);x.beginPath();x.ellipse(0,0,70,90,0,0,7);x.fillStyle='#c0703e';x.fill();x.strokeStyle=INK;x.lineWidth=8;x.stroke();x.restore();x.strokeStyle='#7fd0ff';x.lineWidth=16;x.setLineDash([24,18]);x.lineDashOffset=-t*200;x.beginPath();x.moveTo(a+60,b-40);x.quadraticCurveTo(a+110,b+100,a+90,b+500);x.stroke();x.setLineDash([])};
 H(S,t=>eg(4,{hat:'bald',arms:[{s:-1,x:-150,y:850},{s:1,x:170,y:500,e:[260,640],item:pour}],f:{eye:'side',lx:3,mouth:'flat',turn:.5}}),[0,0,0],{res:1,fps:30,show:t=>t>st,move:t=>[sx(t)+1.4,0,2.1]});
 // YOU (L0) and FRIEND (L3)
 H(S,t=>eg(4,{hat:'bald',arms:t<A(6,1,0)?HOLD(E.hook):CROSS,f:{eye:'happy',mouth:'grin',up:.5}}),[0,0,3],{res:1,fps:30,show:t=>t<A(6,4,0)});
 H(S,t=>eg(1,{hat:'wig',arms:t>A(6,3,0)&&t<A(6,3,1)?POINT:CROSS,f:{eye:'happy',mouth:t>A(6,3,0)&&t<A(6,3,1)?'talk':'smile',up:.5,turn:-.4}}),[1.5,0,3.2],{res:1,fps:30,show:t=>t>A(6,2,0)&&t<A(6,4,0)});
 // the inscribed block for Friends of Khufu
 const ib=box(1.5,1,1,mat(toTex(paint(512,340,(x,w,h)=>{x.fillStyle='#e6bf86';x.fillRect(0,0,w,h);x.strokeStyle='#b8402e';x.lineWidth=10;x.font='900 64px Inter';x.fillStyle='#b8402e';x.textAlign='center';x.fillText('FRIENDS',w/2,120);x.fillText('OF KHUFU',w/2,200);x.strokeRect(30,40,w-60,h-80)}))));S.add(ib,[3.2,.5,2.2],[0,-.4,0]);
 textCard(S,'2,300,000',[-2,6,-16],A(6,1,0)+.6,'#b8402e',1000,170,'STONE BLOCKS',A(6,1,0)+7,3.2);
 textCard(S,'TALLEST BUILDING',[-6,13,-26],A(6,1,0)+7.2,'#2b4f9a',1100,120,'FOR ~4,000 YEARS',A(6,2,0),5);
 textCard(S,'NOT SLAVES',[10,2.4,1.2],A(6,2,0)+1.2,'#2f7a3a',900,150,'PAID WORKERS',A(6,3,0),1.3);
 textCard(S,'WATER = LESS FRICTION',[-1,2.0,2.4],A(6,4,0)+5.5,'#2b4f9a',1200,110,null,1e9,1.3);
}
// Deir el-Medina village
{const S=sets.deir=mkSet({sky:skyCanvas([[0,'#2a5fd0'],[.25,'#5fa4ee'],[.42,'#ffc98a'],[.5,'#ffb06a'],[1,'#ffb06a']],{clouds:5,cc:'#fff0dc',ck:'rgba(255,170,120,.5)',seed:19}),fog:['#ffb67c',24,110],hemi:['#cfc6ff','#d89a78',.7],sun:['#ffdca8',.72,[10,9,6]],sz:15});
 desertGround(S,29,['#e8b878','#c98a50','#f8d49a']);cliffs(S,'#c9784a',[[-18,-20,10,12,6,1],[18,-22,10,13,6,2],[0,-34,20,16,8,3],[-30,-6,8,10,6,4],[30,-8,8,10,6,5]]);
 [[-7,-4,.3],[-7.4,.4,.15],[-7,4.6,.1],[7,-4,-.3],[7.3,.5,-.15],[7,4.8,-.1],[0,-9,0]].forEach(([x,z,r],i)=>mudhouse(S,[x,0,z],x<0?Math.PI/2+r:-Math.PI/2+r,1.1,i+2));
 E.table(S,[0,0,1.4],3.4,1.1,.8);const pay=A(7,1,0);
 const items=[];for(let i=0;i<4;i++)items.push(E.sack(S,[-1.4+i*.3,.84,1.15],.55));for(let i=0;i<4;i++)items.push(jar(S,[.2+i*.36,.84,1.25],.9,['#c0703e','#b5683a','#d08a4a','#a85a32'][i]));
 const br=[];for(let i=0;i<4;i++){const b=new T.Mesh(new T.SphereGeometry(.14,10,6),mat('#d89a52'));b.scale.set(1,.55,1);S.add(b,[-1.3+i*.28,.86,1.7]);br.push(b)}
 const fish=box(.5,.08,.16,mat('#9ab0c0'));S.add(fish,[.8,.86,1.75],[0,.3,0]);const on=[];for(let i=0;i<3;i++){const o=new T.Mesh(new T.SphereGeometry(.08,8,6),mat('#e8d0a0'));S.add(o,[1.2+i*.15,.88,1.6]);on.push(o)}
 const all=[...items,...br,fish,...on];S.tick=[t=>all.forEach((m,i)=>{const k=ss(pay+i*.35,pay+i*.35+.3,t);m.scale.setScalar(Math.max(.001,k*(1+.15*Math.sin(Math.min(1,k)*3.14))));if(m===fish)m.scale.y*=1})];
 H(S,t=>{const b=t>A(7,2,0)-.5;return eg(4,{hat:'bald',arms:b?[{s:-1,x:-150,y:850},{s:1,x:150,y:420+Math.sin(t*4)*20,e:[260,600],item:cup}]:CROSS,tilt:b?Math.sin(t*2)*.05:0,f:{eye:b?'happy':'open',mouth:b?(t<A(7,2,1)?'talk':'grin'):'smile',up:.5,turn:-.2}})},[-.6,0,2.4],{res:1,fps:30});
 H(S,t=>eg(1,{hat:'wig',arms:t>A(7,3,0)+6?FIST(t):CROSS,f:{eye:t>A(7,3,0)+6?'happy':'open',mouth:t>A(7,3,0)+6?'grin':'smile',turn:-.4}}),[1.2,0,2.6],{res:1,fps:30});
 // scribe handing out rations
 H(S,t=>eg(3,{hat:'wig',arms:HOLD(E.papyrus()),f:{eye:'side',lx:-2,mouth:'flat',turn:-.4}}),[2.6,0,.6],{res:.8});
 [[-3,3.6],[-4.2,2.4],[3.8,3],[4.6,1.6]].forEach(([x,z],i)=>H(S,t=>eg(i+5,{arms:t>A(7,3,0)+6?FIST(t+i):CROSS,f:{eye:t>A(7,3,0)+6?'happy':'open',mouth:t>A(7,3,0)+6?'grin':'flat',turn:x<0?.4:-.4}}),[x,0,z],{res:.7}));
 textCard(S,'DEIR EL-MEDINA',[0,3.6,-2],A(7,0,0)+3,'#b8402e',1100,110,'THE TOMB BUILDERS\' VILLAGE',A(7,1,0),2.2);
 textCard(S,'NO COINS',[-.2,2.5,1.2],A(7,1,0)+.3,'#1b1430',800,150,'PAID IN FOOD + BEER',A(7,2,0)-.3,1.2);
 textCard(S,'THE STRIKE WORKED',[0,3.0,1],A(7,3,1)-4,'#2f7a3a',1100,120,null,1e9,1.5);
}
