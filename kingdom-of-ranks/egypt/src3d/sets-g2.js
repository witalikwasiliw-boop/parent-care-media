import * as E from './egkit.js';const {T,mkSet,mat,box,cyl,skyCanvas,toTex,paint,ss,clamp,INK,eg,H,CROSS,DOWN,HIPS,POINT,FIST,PULL,HOLD,UP2,textCard,palm,cliffs,desertGround,water,mudhouse,pyramid,jar,sack,reeds,boat,stick,sickle,papyrus,glyphTex,stones,dirt,ground}=E;
import {tl} from './egmain.js';export const G0=32.508;const A=tl(G0);
export const sets={};
// ranks step pyramid (intro)
export function stepsSet(sets,A,you,top){const S=sets.steps=mkSet({sky:skyCanvas([[0,'#2a3a9a'],[.3,'#7a6ad0'],[.45,'#ffb070'],[.5,'#ffd08a'],[1,'#ffd08a']],{clouds:5,cc:'#ffe6c8',seed:8}),fog:['#ffc890',30,140],hemi:['#c8b8ff','#d8946a',.72],sun:['#ffdca0',.75,[9,14,10]],sz:16});
 desertGround(S,3);cliffs(S,'#d98c5a');const R=['FARMER','TOMB BUILDER','SCRIBE','SOLDIER','PRIEST','VIZIER'];const st=E.stones;
 R.forEach((r,i)=>{const w=14-1.9*i;const m=mat(toTex(st(30+i,['#e6be82','#dcb072','#efcc94'],{rows:2,n:6,rad:6}),2,1));S.add(box(w,.9,w,m),[0,i*.9+.45,0]);const lt=toTex(paint(1024,128,(x,W,Hh)=>{x.fillStyle='#24140c';x.beginPath();x.roundRect(250,14,524,100,20);x.fill();x.strokeStyle='#f0c64a';x.lineWidth=6;x.stroke();x.fillStyle='#fff';x.font='900 64px Inter';x.textAlign='center';x.textBaseline='middle';x.fillText(r,512,66)}));const lb=new T.Mesh(new T.PlaneGeometry(4,.5),new T.MeshBasicMaterial({map:lt,transparent:true}));S.add(lb,[0,i*.9+.45,w/2+.02])});
 const g=mat('#f0c64a');S.add(box(1.6,.5,1.6,g),[0,5.4+.25,0]);
 H(S,you,[0,0,8.2],{res:1,fps:30});H(S,top,[0,5.9,0],{res:.9,fps:30});
 [[-9,4],[9,5],[-12,-3],[12,-2]].forEach(([x,z])=>palm(S,[x,0,z]));return S}
stepsSet(sets,A,t=>eg(4,{hat:'bald',arms:t<A(1,0,1)?DOWN:CROSS,f:{eye:t<7?'wide':'open',ly:-2.5,mouth:t<7?'open':'smile',brow:.3,up:.6}}),t=>eg(2,{hat:'nemes',collar:'#f0c64a',kilt:'#fbf6e8',arms:CROSS,f:{eye:'squint',mouth:'smirk',brow:.3,turn:0}}));
E.cardSet(sets,[['FARMER','THE BOTTOM · paid in what you grow','FARM',A(2),A(2,null,1)]]);
// Nile farm
{const S=sets.nile=mkSet({sky:skyCanvas([[0,'#1c66d0'],[.3,'#58a8f0'],[.5,'#e8f4ff'],[1,'#e8f4ff']],{clouds:8,seed:14}),fog:['#d8ecf8',34,140],hemi:['#cfe0ff','#a08858',.74],sun:['#fff0cc',.72,[-10,13,9]],sz:16});
 S.add(ground(dirt(21,'#8a7a3e','#6a5a2e','#a8984e',{peb:30,pebc:'#7a6a3a'}),22));
 // field rows (green) near camera
 const fld=toTex(paint(512,512,(x,w,h)=>{x.fillStyle='#7a6a34';x.fillRect(0,0,w,h);for(let i=0;i<16;i++){x.fillStyle=i%2?'#7fa83e':'#94bc4a';x.fillRect(0,i*32,w,22);x.strokeStyle=INK;x.lineWidth=2;x.globalAlpha=.3;x.strokeRect(0,i*32,w,22);x.globalAlpha=1}}),4,4);
 const fm=new T.Mesh(new T.PlaneGeometry(22,10),new T.MeshLambertMaterial({map:fld}));fm.rotation.x=-Math.PI/2;fm.receiveShadow=true;S.add(fm,[-1,.02,1.5]);
 water(S,-.05,[140,26],[0,0,-14],'#4f8aa8');const fl=water(S,-.3,[24,11],[-1,0,1.5],'#6a8a90');S.flood=fl;
 const mud=new T.Mesh(new T.PlaneGeometry(22,10),new T.MeshLambertMaterial({color:'#2a2018',transparent:true,opacity:0}));mud.rotation.x=-Math.PI/2;S.add(mud,[-1,.04,1.5]);
 const fT=[A(3,1,0)+2,A(3,1,0)+5,A(3,1,0)+9.5,A(3,1,0)+12];S.tick.push(t=>{const k=ss(fT[0],fT[1],t)*(1-ss(fT[2],fT[3],t));fl.position.y=-.3+k*.42;mud.material.opacity=ss(fT[2],fT[3],t)*(1-ss(A(3,2,0),A(3,2,0)+1,t))*.85});
 reeds(S,[[-9,-1.2,1.3],[-6,-1.4,1],[-3,-1.1,1.2],[1,-1.3,1.1],[4,-1.2,1.3],[8,-1.4,1],[11,-1.1,1.2]]);
 [[-11,-2],[-7.5,-3],[6,-2.6],[13,-2],[-15,3]].forEach(([x,z],i)=>palm(S,[x,0,z],1+i*.08));
 boat(S,[-4,0,-9],.1,1.2);boat(S,[9,0,-12],-.2,1);
 cliffs(S,'#d9a070',[[-40,-70,30,14,12,1],[10,-80,40,18,14,2],[50,-70,30,13,12,3]]);E.pyramid(S,[24,0,-60],16);E.pyramid(S,[38,0,-66],11);
 mudhouse(S,[8.5,0,1.5],-.5,1,3);mudhouse(S,[12.2,0,-.2],-.7,.9,5);
 const fd=t=>t>A(3,1,0)+2.5&&t<A(3,2,0);const notF=t=>!fd(t);
 // farmers with sickles
 [[-6,2.4],[-4.4,.8],[-2.2,3.2],[2.6,1.0],[4.4,2.8]].forEach(([x,z],i)=>H(S,t=>eg(i+6,{arms:[{s:-1,x:-150,y:850},{s:1,x:200+Math.sin(t*3+i)*60,y:560+Math.cos(t*3+i)*80,e:[260,700],item:sickle}],tilt:Math.sin(t*3+i)*.04,f:{eye:'open',mouth:'flat',turn:i%2?.4:-.4}}),[x,0,z],{res:.7,show:t=>notF(t)&&t<A(3,3,0)}));
 // YOU + MOM by the river bank
 const you=t=>{const haul=t>A(3,3,0)&&t<A(3,4,0);return eg(4,{hat:'bald',arms:haul?PULL:t>A(3,2,0)&&t<A(3,3,0)?CROSS:DOWN,tilt:haul?-.12:0,walk:haul,f:{eye:haul?'squint':t>A(3,2,0)?'side':'open',lx:2,mouth:haul?'frown':'flat',brow:haul?-.8:-.2,turn:.3,sweat:haul}})};
 H(S,you,[0,0,2],{res:1,fps:30,show:t=>notF(t)&&t<A(3,3,0)});
 H(S,t=>eg(7,{hat:'wig',wigc:'#1d1626',kilt:null,robe:'#f4ecd6',uni:'#f4ecd6',arms:CROSS,f:{eye:'open',lx:-2,mouth:t>A(3,2,0)&&t<A(3,2,1)?'talk':'frown',brow:-.9,turn:-.4}}),[1.5,0,2.3],{res:1,fps:30,show:t=>t>A(3,2,0)-1&&t<A(3,3,0)});
 // hauling: block on sled + YOU pulling, separate actor moving
 const hx=t=>-7+ (t-A(3,3,0))*.45;const sl=new T.Group();const blk=box(1.5,1,1,mat(toTex(stones(8,['#e9c48c','#e0b87c'],{rows:1,n:1,rad:4}))));blk.position.y=.62;sl.add(blk);const sd=box(2,.14,1.1,mat('#9a6a3c'));sd.position.y=.07;sl.add(sd);S.add(sl,[-9,0,-.2]);S.tick.push(t=>{sl.visible=t>A(3,3,0)-.5&&t<A(3,4,0)+.5;sl.position.x=hx(t)-1.9});
 H(S,t=>you(t),[0,0,0],{res:1,fps:30,show:t=>t>A(3,3,0)-.5&&t<A(3,4,0)+.5,move:t=>[hx(t),0,-.1]});
 [0,1].forEach(i=>H(S,t=>eg(i+8,{arms:PULL,walk:1,tilt:-.12,f:{eye:'squint',mouth:'frown',brow:-.8,sweat:1}}),[0,0,0],{res:.8,show:t=>t>A(3,3,0)-.5&&t<A(3,4,0)+.5,move:t=>[hx(t)+.9+i*.8,0,-.6+i*.5]}));
 // family on the roof (night-ish sleeping, Zs)
 [[8.0,1.6,'bald',5],[9.0,1.3,'wig',7]].forEach(([x,z,h,i])=>H(S,t=>eg(i,{hat:h,kilt:i==7?null:'#f4ecd6',robe:i==7?'#f4ecd6':null,uni:i==7?'#f4ecd6':eg(i).uni,arms:CROSS,f:{eye:'closed',mouth:'open'}}),[x,2.45,z],{res:.8,show:t=>t>A(3,4,0)}));
 S.card(400,400,500,(x,t)=>{x.fillStyle='#fff';x.strokeStyle=INK;x.lineJoin='round';for(let i=0;i<3;i++){const k=((t*.7+i/3)%1);x.globalAlpha=1-k;x.font=`900 ${60+k*70}px Inter`;x.lineWidth=14;x.strokeText('Z',120+k*110+i*8,330-k*200);x.fillText('Z',120+k*110+i*8,330-k*200)}x.globalAlpha=1},{p:[9.2,4.1,1.6],shadow:false,foot:0,face:1,fps:15,show:t=>t>A(3,4,0)+1});
 textCard(S,'9 IN 10',[-1.5,2.2,3.2],A(3,0,0)+3.2,'#2f7a3a',800,170,'EGYPTIANS WERE FARMERS',A(3,1,0),1.7);
 textCard(S,'THE NILE FLOOD',[-1,1.2,3.4],A(3,1,0)+1,'#2b4f9a',1000,130,'3 MONTHS UNDER WATER',A(3,1,0)+10.5,2.2);
 textCard(S,'BLACK MUD',[-1,1.0,3.6],A(3,1,0)+10.6,'#1b1430',900,140,'THE BEST SOIL ON EARTH',A(3,2,0),2.2);
 // --- tax scene actors (seg 4)
 const tx=t=>t>A(4);const SKS=[];for(let i=0;i<6;i++)SKS.push(E.sack(S,[-1.6+i*.62,0,.6+(i%2)*.15],.9));S.tick.push(t=>SKS.forEach(m=>m.visible=tx(t)));
 H(S,t=>eg(1,{hat:'wig',collar:'#c8402e',arms:t>A(4,3,0)+3&&t<A(4,3,0)+7?[{s:-1,x:-150,y:850},{s:1,x:150+Math.sin(t*8)*40,y:260,e:[260,420],item:stick}]:[{s:-1,x:-130,y:800,e:[-230,640]},{s:1,x:150,y:620,e:[250,720],item:stick}],f:{eye:'squint',mouth:t>A(4,1,0)&&t<A(4,1,1)?'talk':'smirk',brow:-.9,turn:.5}}),[-1.6,0,1.9],{res:1,fps:30,show:tx});
 H(S,t=>eg(3,{hat:'wig',arms:HOLD(papyrus()),f:{eye:'side',lx:-3,mouth:'flat',brow:.2,turn:-.3}}),[-3.1,0,1.2],{res:.8,show:tx});
 H(S,t=>eg(5,{hat:'bald',arms:[{s:-1,x:-150,y:850},{s:1,x:180,y:700,e:[260,760]}],f:{eye:'squint',mouth:'flat',turn:.4}}),[2.7,0,.6],{res:.7,show:tx});
 H(S,t=>{const pl=t>A(4,2,0)&&t<A(4,2,1);return eg(4,{hat:'bald',arms:pl?UP2(t):CROSS,f:{eye:pl?'wide':'open',lx:-2,mouth:pl?'talk':'frown',brow:pl?.8:-.5,turn:-.4,sweat:pl}})},[.6,0,2.4],{res:1,fps:30,show:tx});
 textCard(S,'HIPPOS + LOCUSTS',[.6,2.0,1.5],A(4,2,0)+1.5,'#b8402e',1000,120,null,A(4,2,1)+.3);
 textCard(S,'NO PAY = A BEATING',[-1.2,3.1,2.4],A(4,3,0)+2.5,'#b8402e',1000,120,null,A(4,3,1),1.6);
}
